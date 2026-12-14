#!/usr/bin/env python3
"""Build an offline French CG progress report and its portable ZIP.

    python3 scripts/buildCgBibleGallery.py /path/to/new-folder
    python3 scripts/buildCgBibleGallery.py --check /path/to/new-folder
    python3 scripts/buildCgBibleGallery.py --no-zip /path/to/folder-only
    python3 scripts/buildCgBibleGallery.py --no-zip --check /path/to/folder-only

Run with the project's Node.js on PATH and the full CG media installed.
The output is a snapshot. Supply a new folder to preserve older reports.
Use --check to compare the folder and ZIP with the current catalog.
"""

import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
PLAN = "docs/cg/roster-production-2026-10-18.json"
BIBLE = "docs/cg/roster-fidelity-bible-2026-10-18.json"
BATCH = "docs/cg/roster-global-batch-wave11-2026-10-26.json"
CATALOG = "src/game/cg/cgRosterArtwork.generated.json"
# Curate by stable character and slot IDs. Paths, artwork types and hashes
# come from the selected gallery versions, never from scanning a folder.
FIRST_PORTRAITS = (
    "oryn_pell", "sio_lume", "ysolde_quarz", "bramm_treize",
    "cael_rhizome", "mousse_noeud", "elise_varenne", "tomas_grey",
)
GALLERY = {
    **{hero: range(1, 16) for hero in FIRST_PORTRAITS},
    "azael_vorn": range(1, 16),
    "stage_light_mj": range(1, 16),
    "korr_venn": range(1, 16),
    "brokk_embervein": range(1, 16),
    "ixo_9": range(1, 16),
    "mj_performer": (13,),  # Only the costume from the musical DLC.
}


def gallery_text(profile, slot, published, master):
    """Read the French story attached to this exact gallery version."""
    hero = profile["characterId"]
    require(published["characterId"] == hero and
            published["assets"]["master"]["sha256"] == master["sha256"],
            f"Légende incompatible avec le visuel — {hero} {slot}")
    title = published["title"]["fr"].split(" — ", 1)[-1].strip()
    if re.match(r"^CG[0-9]{2}\b", title):
        # The first Ixo and Azael records used technical titles and prompts.
        if hero == "azael_vorn" and slot in ("CG02", "CG03"):
            title = {"CG02": "La lanterne aux braises", "CG03": "Le marché des contrats ardents"}[slot]
        else:
            title = profile["cgRequirements"]["themes"][slot]["themeBrief"]
        return title, ""
    summary = published["promptSummary"]["fr"].strip()
    return title, summary if summary != title else ""


def delivery(hero, number):
    # Preserve the prior deliveries. Do not count older images from the
    # newly completed series as new illustrations.
    if hero in FIRST_PORTRAITS:
        return "essor" if number == 1 else "new"
    if hero == "azael_vorn":
        return "early" if number in (2, 3) else "essor"
    if hero == "stage_light_mj":
        return "early" if number == 3 else "essor"
    if hero == "ixo_9":
        return "early" if number <= 7 else "first"
    if hero == "brokk_embervein" and number <= 5:
        return "first"
    if hero in ("korr_venn", "brokk_embervein", "mj_performer"):
        return "second"
    raise ValueError(f"Lot non attribué à {hero}, CG{number:02}")


QUEUE = {
    "needs-character-brief": "B",
    "needs-reference": "R",
    "ready-for-generation": "P",
    "provider-refused": "F",
    "not-applicable-documented": "N",
    "delivered-current": "A",
    "source-correction-refused": "C",
    "needs-source-correction": "D",
}
QUALIFICATION = {
    "identity-or-visual-locks-incomplete":
        "Identité ou critères visuels à préciser",
    "character-specific-lock-needs-image-comparison":
        "Critères définis, images à comparer",
    "specific-target-proposed-needs-source-review":
        "Incarnation proposée, sources à vérifier",
    "original-project-reference-to-compare":
        "Référence originale du projet à comparer",
    "source-evidence-qualified-needs-final-comparison":
        "Sources qualifiées, comparaison finale à faire",
    "documentary-lock-needs-inspected-identity-image":
        "Documentation établie, visuel de référence à examiner",
    "source-identity-qualified-existing-sprite-too-far-correction-blocked":
        "Identité établie, correction du sprite bloquée",
    "reference-compared-close-to-reference-not-certified":
        "Ressemblance constatée, sans certification",
    "current-selected-sprite-too-far-source-qualified-no-atlas-attempt":
        "Source vérifiée, sprite trop éloigné et planche à refaire",
    "current-selected-sprite-too-far-from-terrestrial-target-no-atlas-attempt":
        "Forme terrestre à corriger, planche à refaire",
    "published-pilot-target-needs-edition-specific-source-comparison":
        "Version pilote à comparer à la bonne édition",
    "source-identity-qualified-existing-sprite-too-far-correction-needed":
        "Identité établie, sprite à corriger",
}


def require(ok, message):
    # Exceptions remain active under python -O.
    if not ok:
        raise ValueError(message)


def audit_catalog():
    """Reuse the registered active/archived media and reference verification."""
    process = subprocess.run(
        ["node", "scripts/auditCgBibleProgress.mjs", "--gaps"],
        cwd=ROOT, stdout=subprocess.PIPE, check=False,
    )
    if not process.stdout:
        process.check_returncode()
    report = json.loads(process.stdout)
    require(not report["issues"], f"Échec du contrôle CG — {report['issues'][:3]}")
    process.check_returncode()
    return report


def artwork(asset, key):
    """Check the exact bytes that will be written, even after the full audit."""
    source = asset["path"]
    require(re.fullmatch(r"/cg/(?:[a-z0-9-]+/)+[a-z0-9-]+\.webp", source), key)
    data = (ROOT / "public" / source[1:]).read_bytes()
    require(len(data) == asset["bytes"] and sha256(data).hexdigest() == asset["sha256"],
            f"Image modifiée ou absente — {key}")
    require((asset["width"], asset["height"]) == (1536, 2048), key)
    return data


def original_progress(rows, refs, expected):
    """Separate at least one available CG, complete series, and verified references."""
    original = {r[0]: r[3] for r in rows if r[5]}
    require(len(original) == refs["subjects"] and len(set(original) - set(refs["missing"])) == refs["verified"],
            "Nombre de références originales incohérent")
    originals = {
        "available": sum(c in "ACD" for line in original.values() for c in line),
        "applicable": sum(c != "N" for line in original.values() for c in line),
        "subjectsIllustrated": sum(any(c in "ACD" for c in line) for line in original.values()),
        "portraits": sum(line[0] in "ACD" for line in original.values()),
        "portraitsApplicable": sum(line[0] != "N" for line in original.values()),
        "subjectsComplete": sum(not any(c in "BPRF" for c in line) for line in original.values()),
        "unproduced": sum(c in "BPRF" for line in original.values() for c in line),
        "readyForGeneration": sum(line.count("P") for hero, line in original.items()
                                  if hero not in refs["missing"]),
    }
    require(all(expected[key] == value for key, value in originals.items()),
            "Nombre d’illustrations originales incohérent")
    return originals


def load_report(report, selection=GALLERY):
    def load(name):
        return json.loads((ROOT / name).read_bytes())

    totals = report["totals"]
    plan, bible = load(PLAN), load(BIBLE)
    summary = bible["summary"]
    slots = [s["slot"] for s in plan["slots"]]
    require(slots == [f"CG{i:02}" for i in range(1, 16)], "Série CG incomplète")
    require(not totals["unavailable"], "Le contrôle a détecté des fichiers manquants")
    require(totals["subjects"] == summary["subjects"] == len(plan["subjects"])
            and totals["slots"] == summary["cgSlots"]
            and totals["universes"] == summary["universes"], "Désaccord entre le plan et la Bible")
    profiles = {p["characterId"]: p for p in bible["subjects"]}
    queue = {p["characterId"]: {j["slot"]: j["queueStatus"] for j in p["jobs"]}
             for p in load(BATCH)["subjects"]}
    entries = {entry["id"]: entry for entry in plan["entries"]}
    catalog = {entry["id"]: entry for entry in load(CATALOG)["entries"] if entry["characterId"] in selection}
    gaps = {r["characterId"]: r for r in report["subjects"]}
    require(set(profiles) == set(queue) == {r["characterId"] for r in plan["subjects"]},
            "Dossiers incohérents")
    require(set(summary["qualificationStatuses"]).issubset(QUALIFICATION),
            "Un statut visuel de la Bible reste à traduire")
    keys = [k for k in QUALIFICATION if k in summary["qualificationStatuses"]]
    require(set(selection).issubset(profiles), "Personnage introuvable dans la Bible")
    rows, pictures, media, notes = [], [], {}, {}
    stages = Counter()
    for subject in plan["subjects"]:
        hero = subject["characterId"]
        profile, gap = profiles[hero], gaps.get(hero)
        require(profile["universe"] == subject["universe"], hero)
        codes = []
        for number, slot in enumerate(slots, 1):
            cell = subject["matrix"][slot]
            status = queue[hero][slot]
            key = hero + ":" + slot
            code = QUEUE[status]
            stages[status] += 1
            codes.append(code)
            if code == "N":
                require(cell["status"].startswith("not-applicable-"), key)
                notes[key] = cell.get("reason") or "Exception documentée dans la série pilote."
            elif code in "ACD":
                require(cell["status"] == "generated" and not (gap and slot in gap["missing"]), key)
            else:
                require(gap and gap["missing"].get(slot) == status, key)
            if number in selection.get(hero, ()):
                require(code in "ACD", f"Illustration de la sélection à produire — {key}")
                entry = entries[cell["entryId"]]
                require(entry["characterId"] == hero and entry["type"] == cell["type"], key)
                filename = f"{hero.replace('_', '-')}-{slot.lower()}.webp"
                master = entry["currentAssets"]["master"]
                media[filename] = artwork(master, key)
                title, summary_text = gallery_text(profile, slot, catalog[entry["id"]], master)
                pictures.append([hero, number - 1, filename, entry["type"], delivery(hero, number),
                                 title, summary_text])
        available = sum(c in "ACD" for c in codes)
        applicable = len(slots) - codes.count("N")
        require((available, applicable) == ((gap["available"], gap["applicable"])
                if gap else (applicable, applicable)), hero)
        rows.append([hero, profile["characterName"], profile["universe"], "".join(codes),
                     keys.index(profile["qualificationStatus"]),
                     int(profile["incarnation"]["status"] == "original-project-canon"),
                     int(profile["readiness"]["visualFidelityApproved"]),
                     int(profile["readiness"]["visualReference"] == "independent-image-inspected-with-limitations")])

    require(len(media) == len(pictures) == sum(map(len, selection.values())) > 0,
            "Sélection d’illustrations incomplète")
    require(Counter({k: v for k, v in stages.items() if QUEUE[k] in "BPRF"})
            == Counter(report["unproducedByQueue"]), "File de production incohérente")
    require(Counter({k: v for k, v in stages.items() if QUEUE[k] in "CD"})
            == Counter(report["corrections"]), "Suivi des corrections incohérent")
    require(Counter(keys[r[4]] for r in rows) == Counter(summary["qualificationStatuses"]),
            "Répartition de l’évaluation visuelle incohérente")
    require(sum(r[6] for r in rows) == summary["perfect1to1Approvals"]
            and sum(r[7] for r in rows) == summary["withInspectedIndependentLocalCanonImage"],
            "Indicateurs de référence ou de validation incohérents")
    for index, slot in enumerate(slots):
        cells = Counter(r[3][index] for r in rows)
        expected = report["bySlot"][slot]
        require(sum(cells[c] for c in "ACD") == expected["available"]
                and cells["N"] == expected["notApplicable"]
                and sum(cells[c] for c in "BPRF") == expected["unproduced"], slot)
    require(sum(c in "ACD" for r in rows for c in r[3]) == totals["available"]
            and sum(c in "BPRF" for r in rows for c in r[3]) == totals["unproduced"]
            and sum(r[3].count("N") for r in rows) == totals["notApplicable"], "Volumes incohérents")
    complete = sum(not any(c in "BPRF" for c in r[3]) for r in rows)
    partial = sum(any(c in "BPRF" for c in r[3]) and any(c in "ACD" for c in r[3]) for r in rows)
    require(complete == totals["subjectsComplete"] and partial == totals["subjectsPartial"]
            and len(rows) - complete - partial == totals["subjectsUnstarted"]
            and totals["available"] + totals["unproduced"] == totals["applicable"],
            "Répartition des fiches incohérente")
    originals = original_progress(rows, report["originalReferences"], report["originals"])
    pictures.sort(key=lambda p: (tuple(selection).index(p[0]), p[1]))
    data = dict(t=totals, slots=slots, counts=[report["bySlot"][s] for s in slots],
                rows=rows, na=notes, q=[QUALIFICATION[k] for k in keys], summary=summary,
                art=pictures, portraitIds=[hero for hero in FIRST_PORTRAITS if hero in selection],
                originalRefs=report["originalReferences"], originals=originals)
    return data, media


def render_files(data, media):
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    html = TEMPLATE.replace("DATA_HERE", payload)
    return {"index.html": html.encode("utf-8"), **{"images/" + name: raw for name, raw in media.items()}}


def verify(output, expected, *, with_zip=True):
    """Compare every loose and archived file with the audited contents."""
    archive = output.with_name(output.name + ".zip")
    files = {p.relative_to(output).as_posix() for p in output.rglob("*") if p.is_file()}
    require(files == set(expected), "Fichiers inattendus ou manquants dans la galerie")
    for name, raw in expected.items():
        require((output / name).read_bytes() == raw, f"Galerie locale divergente — {name}")
    if not with_zip:
        return None
    with ZipFile(archive) as bundle:
        prefix = output.name + "/"
        require(sorted(bundle.namelist()) == sorted(prefix + path for path in expected),
                "Liste des fichiers de l’archive incorrecte")
        for name, raw in expected.items():
            require(bundle.read(prefix + name) == raw, f"Archive divergente — {name}")
    return archive


def publish(output, data, media, *, with_zip=True):
    """Stage a complete folder before publishing and keep the ZIP reproducible."""
    archive = output.with_name(output.name + ".zip")
    require(not output.exists() and not archive.exists(), "Choisis un nouveau dossier de sortie.")
    output.parent.mkdir(parents=True, exist_ok=True)
    expected = render_files(data, media)
    with TemporaryDirectory(dir=output.parent) as temp:
        folder = Path(temp) / output.name
        (folder / "images").mkdir(parents=True)
        zip_path = Path(temp) / archive.name
        for name, raw in expected.items():
            (folder / name).write_bytes(raw)
        if with_zip:
            with ZipFile(zip_path, "x") as bundle:
                for name, raw in sorted(expected.items()):
                    # ZIP timestamps and permissions must not depend on the checkout.
                    info = ZipInfo(folder.name + "/" + name)
                    info.create_system = 3
                    info.external_attr = 0o100644 << 16
                    method = ZIP_DEFLATED if name == "index.html" else ZIP_STORED
                    bundle.writestr(info, raw, compress_type=method)
        verify(folder, expected, with_zip=with_zip)
        folder.rename(output)
        if with_zip:
            zip_path.rename(archive)
    return archive if with_zip else None


def main():
    parser = argparse.ArgumentParser(description="Galerie CG autonome, rapport de production et archive ZIP.")
    parser.add_argument("output", type=Path, help="Dossier de cette édition")
    parser.add_argument("--check", action="store_true", help="Comparer l’export et le ZIP aux données actuelles, sans écrire")
    parser.add_argument("--no-zip", action="store_true", help="Créer ou vérifier uniquement le dossier hors ligne")
    args = parser.parse_args()
    output = args.output.expanduser().resolve()
    archive = output.with_name(output.name + ".zip")
    if args.check and not output.is_dir():
        parser.error("Le dossier de cette édition est introuvable.")
    if args.check and not args.no_zip and not archive.is_file():
        parser.error("Archive introuvable. Utilise --no-zip pour vérifier uniquement le dossier.")
    if not args.check and (output.exists() or archive.exists()):
        parser.error("Le dossier ou son archive existe déjà. Choisis un nouvel emplacement.")
    data, media = load_report(audit_catalog())
    if args.check:
        verify(output, render_files(data, media), with_zip=not args.no_zip)
    else:
        publish(output, data, media, with_zip=not args.no_zip)
    print(json.dumps({"index": str(output / "index.html"), "zip": None if args.no_zip else str(archive),
                      "webp": len(media), "batches": Counter(a[4] for a in data["art"]),
                      "totals": data["t"], "originals": data["originals"]}, ensure_ascii=False, indent=2))


TEMPLATE = r"""
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>Bible des illustrations · Multiverse Breach</title>
<style>
*{box-sizing:border-box} :root{--paper:#f8f6ef;--ink:#172c2d;--teal:#036257;--gold:#d89942;--muted:#526767;--line:#d6d9cf;--white:#fffefa}
body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.48 system-ui,sans-serif;font-variant-numeric:tabular-nums}
button,input,select{font:inherit;color:inherit;min-height:44px}button,select,summary{cursor:pointer}button{border:0;background:none;padding:0;text-align:left}button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #b47010;outline-offset:3px}
h1,h2,h3,p,figure{margin:0}h1,h2,h3,.serif{font-family:Georgia,serif;font-weight:400;line-height:1.08;letter-spacing:-.034em}h1{font-size:clamp(42px,4.8vw,71px)}h2{font-size:clamp(29px,3vw,41px)}h3{font-size:27px}small,.muted{color:var(--muted)}small{font-size:13px}
strong{font-weight:650}.wrap{max-width:1260px;width:91%;margin:auto}
header{background:#102f30;color:#f6efe0;border-bottom:3px solid #c99852;position:relative;isolation:isolate;overflow:hidden}
header:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 50% 105% at 77% 55%,#22666498,transparent),linear-gradient(115deg,#091d20,#13373755)}
.top,.line,.flex{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.line,.top{justify-content:space-between}
.top{padding:15px 0;border-bottom:1px solid #efdab434;color:#e6c490}
.kicker,.code{font:600 11px/1.4 ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}
.top .kicker{letter-spacing:.18em}header small{color:#c6d8d0}.hero{display:grid;grid-template-columns:1.4fr 1fr;align-items:center;gap:4%;padding:32px 0 37px}
.lead{color:#c3d6d0;margin:9px 0 25px}.figure{display:flex;gap:24px;align-items:center}
.rate{font:normal clamp(43px,4.65vw,67px)/1 Georgia,serif;letter-spacing:-.04em;white-space:nowrap;color:#f5cd8b}
.rate span{font-size:.56em}.figure strong,.figure small{display:block}.figure strong{font-size:18px}
.bar{background:#dce4df;height:7px;border-radius:5px;overflow:hidden}.bar b{display:block;height:100%;background:var(--teal);border-radius:inherit}
.hero .bar{background:#5b7c777a;margin:13px 0 10px}.hero .bar b{background:#f5c577}
.hero .line{font-size:14px;gap:6px}.hero .line strong{color:#ffdfab}
.cover{position:relative;height:275px;isolation:isolate;display:flex;align-items:center;justify-content:center;min-width:0}
.cover:before,.cover:after{content:"";position:absolute;inset:-9% 1%;border:1px solid #f3ca8838;border-radius:50%;transform:rotate(-16deg);z-index:-1}
.cover:after{transform:rotate(16deg)}
.cover img{aspect-ratio:3/4;height:auto;width:min(36%,172px);border:1px solid #f4d4a5;border-radius:7px;object-fit:cover;box-shadow:0 9px 34px #041515c9;transform:rotate(-9deg) translateX(11%);transition:transform .25s}
.cover img:nth-child(2){z-index:1;transform:translateY(-6%);width:min(42%,198px);flex-shrink:0}
.cover img:nth-child(3){transform:rotate(9deg) translateX(-11%)}
.cover:hover img:nth-child(2){transform:translateY(-9%)}
.cover span{position:absolute;bottom:-4px;z-index:2;background:#ffe0a7;color:#202f2d;box-shadow:0 4px 15px #0e1b24b5;font-size:14px;font-weight:650;border-radius:5px;padding:11px 18px}
nav{background:var(--white);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:3}
nav .wrap{display:flex;gap:34px}nav button{font-weight:600;color:var(--muted);border-bottom:3px solid transparent;min-height:56px;padding-top:3px}
nav button[aria-pressed=true]{color:var(--teal);border-color:var(--teal)}
.tag{font-size:12px;border-radius:4px;background:#e2ece6;padding:3px 7px;color:#195c50}
main{outline:0;padding:32px 0 42px;min-height:68vh;scroll-margin-top:54px}
.intro{color:var(--muted);max-width:820px;margin:10px 0 20px}
.filters,.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0}
.filters button,.stats>*,.box{border:1px solid var(--line);border-radius:9px;background:var(--white);padding:16px 19px;min-width:0}
.stats .serif{display:block}.stats button:hover{background:#edf3eb}.filters button{display:grid;gap:4px}.filters button[aria-pressed=true]{background:#154945;border-color:#154945;color:white}.filters button[aria-pressed=true] small{color:#cdf1de}
.filters .serif,.stats .serif{font-size:34px}.filters .line{gap:6px}.filters button:hover,.pill:hover,.box button:hover{border-color:var(--teal)}
.tools{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px}
input,select,.pill{background:var(--white);border:1px solid #bfcac4;border-radius:6px;padding:9px 12px;min-width:0;font-size:14px}input,select{width:100%}
.pill{display:inline-flex;justify-content:center;align-items:center;gap:6px;font-weight:600;color:var(--teal)}
.search{position:relative}.search input{padding-left:41px}.search svg{position:absolute;left:14px;top:13px}
.report{padding:10px 0;font-size:13px;color:var(--muted);gap:6px}.link{color:var(--teal);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.panel{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--white)}
.row,.cols{display:grid;align-items:center;gap:15px;grid-template-columns:minmax(0,1.25fr) minmax(0,1.1fr) 1.75fr .5fr minmax(83px,.55fr) 17px;width:100%;padding:13px 20px}
.row+.row,.list+.list{border-top:1px solid #e4e5de}.row:hover,.list:hover{background:#f0f6ee}
.cols{font-size:12px;letter-spacing:.02em;background:#e9eee7;color:#455956;font-weight:650}
.row>span{min-width:0;overflow-wrap:anywhere}.row strong{font-size:16px}.row small{font-size:12px}
.matrix{display:grid;grid-template-columns:repeat(15,1fr);gap:3px}.matrix i,.dot{background:#dee3de;height:15px;border-radius:3px;display:block}
.dot{display:inline-block;width:12px;height:12px;vertical-align:-1px;margin-right:4px}i.A{background:#167966}i.N{background:repeating-linear-gradient(130deg,#dedbd0 0 2px,#716c61 2px 3px)}i.P{background:#e5ac40}i.F,i.C{background:#b05c46}
.end{text-align:right}.pages{margin-top:16px}.legend{font-size:13px;color:var(--muted);margin:16px 0}
.pill:disabled{opacity:.52;cursor:default}.list{display:grid;align-items:center;grid-template-columns:64px minmax(0,1.4fr) 1fr .5fr .85fr .6fr;gap:14px;padding:14px 18px;width:100%}
.list .bar{margin-top:5px}.list .code,.code{color:var(--teal)}.list .end{font-weight:600}
.box{margin-top:20px}.box h3{margin-bottom:10px}.box p{max-width:880px}.box button,.statusrow{border-top:1px solid var(--line);padding:12px 0;display:flex;width:100%;gap:15px;align-items:center;justify-content:space-between}.box button strong,.statusrow strong{white-space:nowrap}
.gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(216px,100%),1fr));gap:22px 17px;margin:18px 0 36px}
.gallery button{display:grid;align-content:start;gap:7px}.gallery button small{margin-top:-4px}.gallery button strong{line-height:1.3}
.gallery img{display:block;width:100%;aspect-ratio:3/4;height:auto;border-radius:8px;background:#153e3e}
.gallery button:hover img{outline:3px solid var(--gold);outline-offset:3px}
footer{font-size:14px;border-top:1px solid var(--line);padding:24px 0 50px;color:var(--muted)}footer p{margin-top:10px;max-width:930px}summary{font-weight:600}
dialog{border:none;padding:0;color:var(--ink);background:var(--white);border-radius:11px;width:min(680px,95vw);max-height:92dvh}dialog::backdrop{background:#071b22c9}body:has(dialog[open]){overflow:hidden}
dialog .hd{position:sticky;top:0;background:var(--white);padding:15px 22px;z-index:1;border-bottom:1px solid var(--line);flex-wrap:nowrap}dialog .hd h2{font-size:28px}dialog .body{padding:16px 22px}
.tiles{display:grid;gap:7px;grid-template-columns:repeat(3,minmax(0,1fr));margin:16px 0 0}
.tiles>*{background:#f0f1ec;border-radius:6px;padding:9px;display:grid;align-content:start;gap:3px;font-size:14px}
.tiles .A{background:#dbf0e5}.tiles .P{background:#fcf0cf}.tiles .F,.tiles .C{background:#f8e4db}.tiles .N{background:#eee6d6}.tiles button{text-decoration:underline;text-underline-offset:3px}
#zoom{background:#0a2023;color:white;width:fit-content;max-width:96vw;overflow:auto}
#zoom img{height:auto;width:auto;max-width:95vw;max-height:69dvh;display:block;margin:auto}
#zoom .line{padding:12px;gap:5px;flex-wrap:nowrap}#zoom .pill{min-width:44px}#zoom strong{overflow-wrap:anywhere;font-size:14px}
@media(max-width:880px){
 .hero{grid-template-columns:1.5fr 1fr}.cover{height:205px}.figure{gap:13px}
 .row,.cols{grid-template-columns:1.3fr 1fr 1.4fr .6fr 76px 10px;gap:9px;padding:13px 12px}.filters button,.stats>*{padding:13px}
 .list{grid-template-columns:46px 1.5fr 1fr .75fr .9fr .65fr;gap:7px;font-size:14px;padding:12px}
}
@media(max-width:710px){
 .top{padding:10px 0;gap:5px}.top .kicker{font-size:10px}.top small{font-size:11px}.hero{display:block;padding:20px 0}
 h1{font-size:clamp(32px,8.7vw,50px)}.lead{margin:5px 0 15px;font-size:13px}
 .figure strong{font-size:15px}.figure small,.hero .line{font-size:12px}.rate{font-size:41px}
 .cover{height:155px;width:min(88%,325px);margin:20px auto 2px}.cover img{width:32%}.cover img:nth-child(2){width:36%}.cover span{padding:8px 12px;font-size:13px}
 nav .wrap{gap:6px;justify-content:space-between;width:94%}nav button{font-size:clamp(11px,3.25vw,14px);min-height:49px}nav .tag,.top .aux{display:none}
 main{padding-top:20px;scroll-margin-top:48px}.filters,.stats{grid-template-columns:1fr 1fr;gap:7px;margin:14px 0}.filters .serif,.stats .serif{font-size:27px}.filters button{padding:10px 12px;font-size:13px}.filters small{font-size:11px}
 .tools{grid-template-columns:1fr 1fr;gap:7px}.search{grid-column:1/-1}.search input{font-size:16px}select{font-size:13px;padding:8px 6px}
 .cols{display:none}.row{grid-template-columns:minmax(0,1fr) auto 13px;gap:5px 9px;padding:13px 14px}.row>span:nth-child(2){grid-area:2/1;font-size:13px}
 .row>.matrix{grid-area:3/1/4/4;margin-top:5px}.matrix i{height:11px}.row span:nth-child(4){grid-area:1/2}.row span:nth-child(5){grid-area:2/2;font-size:13px}.row span:last-child{grid-area:1/3/3/4}
 .gallery{grid-template-columns:1fr 1fr;gap:14px 10px}.gallery strong{font-size:13px}.gallery .code{font-size:10px}
 .list{grid-template-columns:42px 1fr auto;gap:6px 9px}.list .end{grid-area:1/3}.list .measures{grid-area:2/1/3/4}.list .rest{grid-area:3/1/4/3}.list small:last-child{text-align:right}
 .tiles{grid-template-columns:1fr 1fr}.tiles>*{font-size:13px}dialog .hd,dialog .body,.box{padding:13px}.box button{font-size:14px}
}
@media(prefers-reduced-motion:reduce){.cover img{transition:none}}

.go,.prev,.next{position:relative;display:inline-block;width:.72em;height:.72em;margin-left:.18em;border-right:1.7px solid currentColor;border-top:1.7px solid currentColor}
.go:after{content:"";position:absolute;width:140%;height:1.7px;top:-.04em;right:0;background:currentColor;transform-origin:right center;transform:rotate(-45deg)}
.prev,.next{width:.58em;height:.58em;transform:rotate(45deg);margin:0 .3em}.prev{transform:rotate(-135deg)}
#zoom a{display:block;color:#ffe0a7;text-underline-offset:3px;font-size:13px}
#zoom .image{display:block;color:inherit;margin:auto;cursor:zoom-in}
#zoom .line{background:#0a2023}
#condition:not(:empty){margin-top:14px;font-size:14px;color:var(--teal);font-weight:600}
#condition:empty{display:none}
.filters button small{font-weight:500}
th,td,.box,.stats,footer{overflow-wrap:anywhere}
.list .end,.row .end,.pages small,button .tag{white-space:nowrap}
@media(max-width:430px){
 .filters button{font-size:12px}.box button{align-items:flex-start}
 .box button strong{font-size:12px}
}

/* Queue metrics, per-character exceptions and the publication groups. */
.filters button:hover:not([aria-pressed=true]),.pill:hover {background:#edf3eb}
.row:focus-visible,.list:focus-visible {outline-offset:-4px}
.legend{gap:6px 20px}
i.D{background:#b05c46}
i.B{background:#81acc2}
i.R{background:#d6dbd6}
.tiles .B{background:#deedf6}
.tiles .D{background:#f8e4db}
.tiles .F{background:#fae4df}
.tiles button:focus-visible{outline-offset:-2px}
.tiles .N small{line-height:1.28}
#zoom .image{min-height:60px}
#zoom img{object-fit:contain;touch-action:pan-y pinch-zoom;max-height:max(160px,90dvh - 226px)}
#zoom .caption{max-width:min(38rem,94vw);font-size:14px;line-height:1.45;color:#d9e7de;padding:10px 18px 0}
#zoom .caption:empty{display:none}
@media(max-height:520px) and (min-width:560px){
 #zoom[open]{display:grid;grid-template-columns:auto minmax(240px,360px);grid-template-rows:auto 1fr auto}
 #zoom .image{grid-row:1/4;grid-column:1}
 #zoom img{max-height:90dvh;max-width:42vw}
 #zoom .line,#zoom .caption{grid-column:2}
 #zoom .caption{align-self:center;font-size:13px;padding:6px 12px}
 #zoom .line:last-child{grid-row:3}
}
.tag.latest {background:#fde5ba;color:#68400d}
.rank {display:inline-block;min-width:2em;font:600 13px ui-monospace,monospace;color:var(--teal)}
.ready .name{flex:1}
.ready .aux{text-align:right}
.ready .aux .bar{width:100%;margin:5px 0}
.ready button:hover,.box button[data-nearest]:hover{color:var(--teal)}
.ready button[data-nearest]{justify-content:center;font-weight:600;color:var(--teal)}
.ready .rank-links{display:flex;flex-wrap:wrap;gap:7px 20px;align-items:center}
.ready .rank-links button{width:auto;border:0;padding:6px 0}
.tiles button .recent{color:#774809}
.people-aux{display:flex;flex-wrap:wrap;gap:6px 14px}
.work-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(25rem,100%),1fr));gap:14px}
.work-grid .box {margin:0}
.work-grid .count {font-size:30px;color:var(--teal);white-space:nowrap;min-width:2.7em}
.work-grid .box button {font-weight:600;align-items:center;text-align:left}
.work-grid .box small {display:block;font-weight:400;margin-top:2px}
.work-grid .intro{margin:6px 0 16px}
.work-grid .box button:last-child {padding-bottom:3px}
.ready {margin-top:18px;scroll-margin-top:68px}
.ready .name {min-width:0}
.ready .name strong {white-space:normal}
.ready .name small {display:block}
.ready .aux {flex-shrink:0}
.queue-note{font-size:14px;line-height:1.45;color:#30584f;padding:12px 15px;margin-top:15px;border-left:3px solid var(--teal);background:#edf4ee}
.groups {display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:9px 0}
.groups .group-title{font-size:13px;color:var(--muted);min-width:64px}
.groups .pill{padding:8px 11px}
.groups .pill[aria-pressed=true]{background:#154945;border-color:#154945;color:white}
.art-pickers {display:grid;grid-template-columns:1fr 1fr;align-items:end;gap:10px;margin:12px 0 20px}
.art-pickers label {display:grid;min-width:0;gap:3px;font-size:13px;color:var(--muted)}
.art-pickers select {color:var(--ink)}
.art-pickers .mobile-group{display:none}
.art-title output{color:var(--teal);font-size:13px;font-weight:600}
.art-hd{border-top:1px solid var(--line);padding-top:16px}
.art-hd .flex {gap:8px}
.art-hd .pill{font-size:13px}
.art-hd h3{margin-bottom:3px}
.art-shortcut {margin-top:12px}
#summary button{font-size:13px;color:#dbf5e8;text-decoration:underline;text-decoration-color:#8aafa0;text-underline-offset:4px}
.gallery img{box-shadow:0 2px 5px #09272017}
.gallery.portraits{grid-template-columns:repeat(4,minmax(0,1fr))}
.portraits article button{width:100%}
.portraits article .link{display:block;font-size:13px}
@media(max-width:860px){.gallery.portraits{grid-template-columns:repeat(2,minmax(0,1fr))}}
.gallery .code .recent {margin-left:8px;font-size:11px;letter-spacing:.05em;background:#fde5ba;color:#68400d;padding:2px 6px;border-radius:3px}
@media(max-width:710px){
 nav .wrap{gap:4px}
 nav button{font-size:clamp(11px,2.8vw,14px)}
 nav .aux{display:none}
 .groups,.art-copy .aux,.art-title .aux{display:none}
 .art-copy{font-size:14px;margin:8px 0}
 .art-pickers{gap:7px;margin:10px 0}
 .art-pickers .mobile-group {display:flex;align-items:center;gap:12px;grid-column:1/-1}
 .mobile-group select{flex:1}
 .art-hd .pill {font-size:12px}
 .art-hd {gap:7px;padding-top:11px}
 .art-hd h3{font-size:24px}
 .art-hd>div:first-child {flex:1 1 145px}
 .ready .rank{font-size:11px;min-width:1.6em}
 .ready button{gap:9px}
 .ready .aux small{font-size:11px}
 .ready .aux{font-size:12px}
 .work-grid .count {font-size:26px}
 .gallery .code .recent{font-size:10px}
 .legend{font-size:12px;gap:6px 12px}
}
</style></head>
<body>
<header><div class="wrap">
<div class="top"><div class="flex kicker"><svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="M16 0L19 13 32 16 19 19 16 32 13 19 0 16 13 13Z"/><path d="M4 4L16 11 28 4 21 16 28 28 16 21 4 28 11 16Z"/></svg>Multiverse Breach</div><small><span class="aux">Suivi de production &nbsp; / &nbsp; </span>Galerie CG</small></div>
<div class="hero"><div><h1>Bible des illustrations</h1><p class="lead" id="scope"></p><div id="summary"></div></div>
<button type="button" class="cover" data-view="gallery" aria-label="Voir la sélection d’illustrations"></button>
</div></div></header>
<nav aria-label="Rubriques">
  <div class="wrap">
    <button data-view="people">Fiches</button>
    <button data-view="work">À produire</button>
    <button data-view="themes">Thèmes<span class="aux"> CG</span></button>
    <button data-view="quality">Fidélité</button>
    <button data-view="gallery">Galerie <span class="tag" id="art-count"></span></button>
  </div>
</nav>
<main id="main" tabindex="-1" class="wrap"></main>
<footer class="wrap">
  <details><summary>Sources et méthode de calcul</summary><div id="method"></div></details>
</footer>
<dialog id="profile" aria-labelledby="pname"></dialog>
<dialog id="zoom" aria-label="Visionneuse des illustrations"></dialog>
<script id="dataset" type="application/json">DATA_HERE</script>
<script>
'use strict';
const $ = s => document.querySelector(s);
const main = $('#main'), profile = $('#profile'), zoom = $('#zoom');
const {t, counts, slots, rows, na, q, art, portraitIds, summary: b, originalRefs, originals} = JSON.parse($('#dataset').textContent);
const names = [
  'Portrait en pied', 'Équipement emblématique', 'Décor', 'Scène d’univers', 'Scène d’action',
  'Entrée en scène', 'Victoire', 'Défaite', 'Plage en famille', 'Tenue de service', 'Scène comique',
  'Changement de camp', 'Transformation ou tenue iconique', 'Version zombie', 'Premiers pas ou futur'
];
const variants = {
  iconicOutfitSwap: 'Tenue iconique', genderSwap: 'Variante de genre',
  firstStep: 'Premiers pas', futureExperienced: 'Version future'
};
const titles = art.map(([, i, , type]) => variants[type] || names[i]);
const labels = {
  A: 'Disponible', C: 'Disponible, correction refusée', D: 'Disponible, correction demandée',
  N: 'Non applicable', B: 'Scène à définir', P: 'Prête à produire',
  F: 'Production refusée', R: 'Référence à qualifier'
};
const actions = {
  R: 'Vérifier l’incarnation et les images de référence du personnage.',
  B: 'Préciser la pose, le thème et le décor dans le brief.',
  P: 'Le brief est prêt. Il reste à créer puis à examiner l’image.',
  F: 'Le refus est consigné. Cette image reste absente de la galerie.'
};
const n = x => x.toLocaleString('fr-FR');
function pct(a, d, k = 1) {
  return d ? (100*a/d).toLocaleString('fr-FR', {minimumFractionDigits:k, maximumFractionDigits:k}) + ' %' : 'N/A';
}
const h = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm = x => String(x).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const byName = (a,b) => a.name.localeCompare(b.name,'fr',{sensitivity:'base'});
const published = code => 'ACD'.includes(code);
const hasGap = code => 'BPRF'.includes(code);
const people = rows.map(([id,name,u,c,qa,oc,approved,inspected]) => {
  const done = Array.from(c).filter(published).length, total = c.replaceAll('N','').length;
  const todo = total - done;
  const verified = oc && !originalRefs.missing.includes(id);
  return {
    id, name, u, c, qa, oc, approved, inspected, verified, total, done, todo, text:norm([name,u,id].join(' ')),
    kind:done===total ? 1 : done ? 2 : 3, fresh:art.some(x => x[0]===id),
    latest:art.some(x => x[0]===id && x[4]==='new'), portrait:portraitIds.includes(id),
    ocIllustrated:oc && done>0, ocPortrait:oc && published(c[0]),
    ocReady:verified && c.includes('P'), ocMissing:oc && todo>0, ocComplete:oc && !todo,
    last:todo===1, few:todo>=2 && todo<=5, missing:todo>0,
    allReady:todo>0 && !/[BRF]/.test(c)
  };
});
// Compare exact coverage before rounding for display. N/A slots do not count.
const byCoverage = (a,b) => b.done*a.total-a.done*b.total || a.todo-b.todo || byName(a,b);
people.sort((a,b) => b.latest-a.latest || b.fresh-a.fresh || byCoverage(a,b));
const get = id => people.find(r => r.id===id);
const totalOf = k => people.reduce((total,r) => total + r.c.split(k).length - 1, 0);
const cast = [...new Set(art.map(item=>item[0]))];
const collection = art.map((_,i)=>i);
const album = id=>collection.filter(i=>art[i][0]===id);
const fullSeries = cast.filter(id=>album(id).length===slots.length);
const apogee = fullSeries.filter(id=>portraitIds.includes(id));
function inGroup(i,key) {
  const [id,slot,,,lot] = art[i];
  if (key==='portraits') return portraitIds.includes(id) && slot===0;
  if (key==='series') return apogee.includes(id);
  return key==='all' || lot===key;
}
const lots = [
  ['all','Toutes'],['series',`${apogee.length} séries d’Apogée`],['portraits','Premiers portraits'],
  ['new','Apogée'],['essor','Essor'],['second','Finale'],['first','Lot 1'],['early','Antérieures']
].map(([key,label])=>[key,label,collection.filter(i=>inGroup(i,key)).length]).filter(([, , count])=>count>0);
const statuses = ['Tous les dossiers','Séries complètes','Séries partielles','Sans illustration'];
const volumes = [t.subjects,t.subjectsComplete,t.subjectsPartial,t.subjectsUnstarted];
const criteria = {
  '':'Toute la production', latest:'Dernier lot', fresh:'Fiches de la galerie', oc:'Créations du projet',
  portrait:'Premiers portraits', ocIllustrated:'Originaux illustrés', ocPortrait:'Portraits CG01 des originaux',
  ocReady:'Originaux prêts à illustrer', ocMissing:'Originaux à terminer', ocComplete:'Séries originales complètes',
  verified:'Référence originale vérifiée', inspected:'Référence externe examinée', approved:'Fidélité 1:1 certifiée',
  missing:'Séries à terminer', allReady:'Tous les briefs restants prêts',
  last:'Une seule CG restante', few:'Deux à cinq CG restantes', N:'Avec N/A', P:'Prêtes à produire',
  B:'Brief à préciser', R:'Référence à qualifier', F:'Production refusée', C:'Correction refusée', D:'Corrections demandées'
};
const size = 24;
let mode = 'people', term = '', kind = 0, filter = '', order = '', page = 0;
let current = 0, cohort = 'all', hero = '', theme = '', viewer = [];
function reset() {
  term = ''; kind = 0; filter = ''; order = ''; page = 0;
}
const arrow = '<i class="go" aria-hidden="true"></i>';

function bar(x,d) {
  return `<div class="bar" aria-hidden="true"><b style="width:${d ? 100*x/d : 0}%"></b></div>`;
}
$('#scope').textContent = `${n(t.subjects)} personnages · ${n(t.universes)} univers · ${slots.length} thèmes par personnage`;
$('#art-count').textContent = art.length;
$('#summary').innerHTML = `<div class="figure">
  <div class="rate">${pct(t.available,t.applicable,3).replace(' %','<span> %</span>')}</div>
  <div><strong>${n(t.available)} illustrations disponibles</strong>
  <small>sur ${n(t.applicable)} emplacements applicables</small></div>
</div>${bar(t.available,t.applicable)}
<div class="line"><strong>${n(t.unproduced)} à produire</strong><small>${t.notApplicable} non applicables (N/A)</small></div>
<button data-filter="oc">Créations originales · ${originals.subjectsComplete}/${originalRefs.subjects} séries complètes ${arrow}</button>`;
const covers = [['oryn_pell',0], ['sio_lume',0], ['ysolde_quarz',0]];
$('.cover').innerHTML = covers.map(([id,i]) => {
  const piece = art.find(a => a[0]===id && a[1]===i) || art.find(a=>a[0]==='brokk_embervein' && a[1]===4) || art[0];
  return `<img src="images/${piece[2]}" alt="">`;
}).join('') + `<span>Voir les ${art.length} illustrations &nbsp; ${arrow}</span>`;

$('#method').innerHTML = `<p>La Bible de fidélité, le plan de production et le rapport de contrôle de la galerie couvrent les personnages de la base et L’Ancre. Le calcul porte exclusivement sur les illustrations CG.</p>
<p>${n(t.subjects)} × ${slots.length} = ${n(t.slots)} emplacements. Les ${t.notApplicable} exceptions documentées sont exclues du dénominateur. Seule la version actuelle de chaque illustration compte. Les ${n(t.archivedAvailable)} variantes archivées restent à part.</p>
<p>Le contrôle a examiné ${n(t.checkedFiles)} fichiers, dont ${n(t.checkedFiles-t.filesWithoutRecordedHash)} avec empreinte SHA-256 de référence. Le contrôle des fichiers et l’évaluation artistique sont indépendants.</p>
<p>Sources locales · roster-fidelity-bible-2026-10-18.json · roster-production-2026-10-18.json · cgRosterArtwork.generated.json · auditCgBibleProgress.mjs --gaps.</p>
<p>Cet instantané embarque les données de suivi et les ${art.length} images des séries sélectionnées. Conserve le dossier images à côté du fichier index.html.</p>`;

function showPeople() {
  main.innerHTML = `<div class="line"><h2 id="result-name">Répertoire</h2><small>Progression par personnage</small></div>
  <div class="filters">${statuses.map((s,i) => `<button data-kind="${i}"><span>${s}</span>
    <span class="line"><span class="serif">${n(volumes[i])}</span>
    <small>${i ? pct(volumes[i],t.subjects) : n(t.universes)+' univers'}</small></span></button>`).join('')}</div>
  <div class="tools">
    <label class="search">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/>
      </svg>
      <input id="search" type="search" aria-label="Rechercher un nom ou un univers" placeholder="Nom ou univers…" value="${h(term)}">
    </label>
    <select aria-label="Filtrer par étape ou catégorie" id="filter">
      ${Object.entries(criteria).map(([key,v])=>`<option value="${key}">${v}</option>`).join('')}
      <optgroup label="Thème à produire">${slots.map((s,i)=>`<option value="t${i}">${s} · ${names[i]}</option>`).join('')}</optgroup>
      <optgroup label="Évaluation visuelle">${q.map((s,i)=>`<option value="q${i}">${s}</option>`).join('')}</optgroup>
    </select>
    <select id="sort" aria-label="Trier les personnages">
      <option value="">Nouveautés d’abord</option><option value="name">Nom de A à Z</option>
      <option value="u">Univers de A à Z</option><option value="done">Plus forte couverture</option>
      <option value="few">Moins de CG restantes</option><option value="todo">Plus de travail restant</option>
    </select>
  </div>
  <p id="condition"></p><div class="line report"><span id="match" role="status"></span>
    <div class="people-aux"><button data-nearest class="link">Les plus proches de 100 %</button>
    <button class="link" data-view="work" hidden>Étapes restantes</button>
    <button class="link" data-reset>Réinitialiser</button></div></div>
  <div id="results"></div>`;
  $('#filter').value = filter;
  $('#sort').value = order;
  $('#search').oninput = e => {term=e.target.value; page=0; results()};
  $('#filter').onchange = e => {filter=e.target.value; page=0; results()};
  $('#sort').onchange = e => {order=e.target.value; page=0; results()};
  results();
}
function matches(r) {
  if (kind && r.kind!==kind) return false;
  if (!filter) return true;
  if (filter.startsWith('q')) return r.qa===Number(filter.slice(1));
  if (filter.startsWith('t')) return hasGap(r.c[Number(filter.slice(1))]);
  return filter.length===1 ? r.c.includes(filter) : r[filter];
}
function progressOrder(a,b) {
  if (order==='done') return byCoverage(a,b);
  if (order==='few') return (a.todo || Infinity)-(b.todo || Infinity) || byName(a,b);
  if (order==='todo') return b.todo-a.todo || byName(a,b);
  if (order==='u') return a.u.localeCompare(b.u,'fr') || byName(a,b);
  return byName(a,b);
}
function results() {
  const ranked = kind===2 && order==='done';
  $('#result-name').textContent = ranked ? 'Séries les plus proches de 100 %' : 'Répertoire';
  $('.people-aux [data-nearest]').hidden = ranked;
  $('.people-aux [data-view]').hidden = !ranked;
  document.querySelectorAll('[data-kind]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.kind===kind));
  const words = norm(term).split(' ');
  const list = people.filter(r=>matches(r) && words.every(w=>r.text.includes(w)));
  if (order) list.sort(progressOrder);
  const total = list.reduce((x,r)=>x+r.total,0), done = list.reduce((x,r)=>x+r.done,0);
  const caption = $('#filter').selectedOptions[0].textContent;
  $('#condition').textContent = filter.startsWith('t') ? 'Thème manquant · '+caption
    : filter.startsWith('q') ? 'Fidélité · '+caption
    : filter ? caption+' · Les chiffres couvrent la totalité des fiches retenues.' : '';
  $('#match').textContent = list.length
    ? `${n(list.length)} ${list.length===1?'fiche':'fiches'} · ${n(done)} / ${n(total)} CG (${pct(done,total,3)}) · ${n(total-done)} à produire · ${n(list.length*slots.length-total)} N/A`
    : 'Aucun personnage trouvé.';
  const pages = Math.ceil(list.length/size);
  page = Math.min(page,Math.max(0,pages-1));
  if (!list.length) {
    $('#results').innerHTML='<p class="box">Aucune fiche dans cette sélection. Essaie un autre nom ou réinitialise les filtres.</p>';
    return;
  }
  const legend = [['A','Disponible'],['P','Prête à produire'],['B','Brief à préciser'],['R','Référence à qualifier'],
    ['F','Production ou correction en attente après refus'],['N','N/A']];
  $('#results').innerHTML = `<div class="panel">
    <div class="cols"><span>Personnage</span><span>Univers</span><span>CG01 – CG15</span>
      <span class="end">Livrées</span><span class="end">Couverture</span></div>
    ${list.slice(page*size,(page+1)*size).map((r,i) => `<button class="row" data-profile="${h(r.id)}">
      <span>${ranked?`<span class="rank">${page*size+i+1}</span>`:''}<strong>${h(r.name)}</strong>
      ${r.latest?'<small class="tag latest">Dernier lot</small>':r.fresh?'<small class="tag">Galerie</small>':''}</span>
      <span class="muted">${h(r.u)}</span>
      <span class="matrix" aria-hidden="true">${Array.from(r.c,(c,i)=>`<i class="${c}" title="${slots[i]} · ${names[i]} · ${labels[c]}"></i>`).join('')}</span>
      <span class="end">${r.done}/${r.total}</span><span class="end">${pct(r.done,r.total,r.done===r.total||!r.done?0:1)}</span>
      <span aria-hidden="true">${arrow}</span></button>`).join('')}
    </div>
    <div class="line pages">
      <button class="pill" data-page="-1" ${!page?'disabled':''}><i class=prev aria-hidden=true></i> Précédent</button>
      <small>${page+1} / ${pages}</small>
      <button class="pill" data-page="1" ${page+1>=pages?'disabled':''}>Suivant <i class=next aria-hidden=true></i></button>
    </div>
    <div class="flex legend">${legend.map(([s,l])=>`<span><i class="dot ${s}"></i>${l}</span>`).join('')}</div>`;
}

function openProfile(id) {
  const r = get(id);
  const stages = ['R','B','P','F'].map(c=>[c,r.c.split(c).length-1]).filter(([,amount])=>amount);
  const pending = stages.length ? stages.map(([c,count])=>`<p><b>${count} · ${labels[c]}</b> — ${actions[c]}</p>`).join('')
    : '<p>Toutes les illustrations applicables sont disponibles.</p>';
  profile.innerHTML = `<div class="hd line"><div><h2 id="pname">${h(r.name)}</h2><small>${h(r.u)}</small></div>
      <button class="pill" data-close>Fermer ×</button></div>
    <div class="body"><div class="line"><strong>${r.done}/${r.total} CG · ${pct(r.done,r.total,2)}</strong>
      <small>${r.todo} à produire · ${slots.length-r.total} N/A</small></div>
    <div style="margin:10px 0 16px">${bar(r.done,r.total)}</div>
    <p><b>Fidélité visuelle</b> · ${q[r.qa]}</p>
    <small>${r.verified?'Référence interne vérifiée':r.inspected?'Référence externe examinée':r.oc?'Référence interne à vérifier':'Référence externe à vérifier'} · ${r.approved?'Fidélité 1:1 certifiée':'Fidélité 1:1 non certifiée'}</small>
    <div class="queue-note">${pending}</div>
    ${fullSeries.includes(id)?`<button class="pill art-shortcut" data-album="${h(id)}">Voir les ${slots.length} images ${arrow}</button>`:''}
    <div class="tiles">${Array.from(r.c,(c,i)=>{
      const idx = art.findIndex(([id,num])=>id===r.id && num===i);
      const tag = idx>=0?'button':'div';
      const action = idx>=0 ? (art[idx][4]==='new'?'<span class="recent">Apogée</span> · ':'')+'Voir l’image '+arrow : labels[c];
      return `<${tag} class="${c}" ${idx>=0?'data-art="'+idx+'"':''}>
        <span class="code">${slots[i]}</span><strong>${idx>=0?h(art[idx][5]):names[i]}</strong>
        <small>${action}${c==='N'?' · '+h(na[r.id+':'+slots[i]]):''}</small></${tag}>`;
    }).join('')}</div></div>`;
  profile.showModal();
  profile.scrollTop = 0;
}

function taskCounts(r) {
  const terms = {
    P:['CG prête à produire','CG prêtes à produire'],
    B:['CG à préciser','CG à préciser'],
    R:['CG en attente de référence','CG en attente de référence'],
    F:['CG refusée','CG refusées']
  };
  return Object.entries(terms).flatMap(([code,labels])=>{
    const count = r.c.split(code).length-1;
    return count ? [count+' '+labels[count===1?0:1]] : [];
  });
}
function showWork() {
  const near = people.filter(r=>r.kind===2).sort(byCoverage);
  const nearReady = near.filter(r=>r.allReady);
  const ready = totalOf('P');
  main.innerHTML = `<h2>${n(t.unproduced)} illustrations à produire</h2>
    <p class="intro">Les étapes ci-dessous répartissent les images manquantes. Un personnage peut apparaître dans plusieurs listes.</p>
    <div class="work-grid">
      <section class="box"><h3>Étapes de production</h3>
        <p class="intro">Part des ${n(t.unproduced)} images restantes.</p>
        ${['R','B','P','F'].map(c=>{
          const count = totalOf(c);
          return `<button data-filter="${c}"><span class="serif count">${n(count)}</span>
            <span>${labels[c]}<small>${actions[c]}</small></span>
            <strong>${pct(count,t.unproduced,2)} ${arrow}</strong></button>`;
        }).join('')}
      </section>
      <section class="box"><h3>Séries à terminer</h3>
        <p class="intro">Le nombre de cases manquantes exclut les N/A documentés.</p>
        ${['last','few','missing'].map(key=>{
          const list = people.filter(r=>r[key]);
          const amount = list.reduce((s,r)=>s+r.todo,0);
          return `<button data-filter="${key}"><span>${criteria[key]}<small>${n(amount)} CG à produire</small></span>
            <strong>${n(list.length)} ${list.length===1?'fiche':'fiches'} ${arrow}</strong></button>`;
        }).join('')}
        <p class="queue-note">${n(ready)} images ont un brief prêt pour la production. Les images déjà livrées qui nécessitent une correction sont suivies séparément dans « Fidélité ».</p>
      </section>
    </div>
    <section class="box ready"><h3>Séries les plus proches de 100 %</h3>
    <p class="intro">${near.length ? 'Les séries partielles sont classées par part des illustrations livrées, hors N/A. Chaque fiche indique les thèmes et les étapes qui restent.' : 'Aucune série en cours.'}</p>
    <div class="rank-links">
      ${near.length>12?`<button data-nearest>Voir les ${n(near.length)} séries partielles ${arrow}</button>`:''}
      ${nearReady.length?`<button data-nearest="ready">Tous les briefs restants prêts · ${n(nearReady.length)} ${arrow}</button>`:''}
    </div>
    ${near.slice(0,12).map((r,i)=>{
      const tasks = r.todo<=5 ? Array.from(r.c,(c,i)=>hasGap(c)?slots[i]+' · '+labels[c]:null).filter(Boolean)
        : taskCounts(r);
      return `<button data-profile="${h(r.id)}"><span class="rank">${i+1}</span>
        <span class="name"><strong>${h(r.name)}</strong>
        <small>${h(r.u)} · ${tasks.join(' / ')}</small></span>
        <span class="aux"><strong>${r.done}/${r.total} · ${pct(r.done,r.total)} ${arrow}</strong>
        ${bar(r.done,r.total)}<small>${n(r.todo)} à produire</small></span></button>`;
    }).join('')}
    </section>`;
}
function showThemes() {
  main.innerHTML = `<h2>Les ${slots.length} thèmes CG</h2>
    <p class="intro">Chaque ligne compare les illustrations disponibles aux emplacements applicables. Sélectionne un thème pour retrouver les personnages qui restent à illustrer.</p>
    <div class="panel">${counts.map((s,i)=>{
      const d = t.subjects-s.notApplicable;
      return `<button class="list" data-filter="t${i}"><span class="code">${slots[i]}</span><strong>${names[i]}</strong>
      <span class="measures">${n(s.available)} / ${n(d)}${bar(s.available,d)}</span>
      <span class="end">${pct(s.available,d,2)}</span><small class="rest">${n(s.unproduced)} à produire</small>
      <small>${s.notApplicable} N/A ${arrow}</small></button>`;
    }).join('')}</div>`;
}


function showQuality() {
  const metrics = [
    [b.perfect1to1Approvals,'Fidélité 1:1 certifiée','approved'],
    [b.withInspectedIndependentLocalCanonImage,'Référence externe examinée','inspected'],
    [b.withInspectedOriginalProjectReference,'Référence originale examinée'],
    [b.withLocalProjectArt,'Visuel local disponible']
  ];
  main.innerHTML = `<h2>Fidélité visuelle</h2>
  <p class="intro">Une série complète indique que toutes les images attendues sont présentes. La certification 1:1 exige une comparaison avec la même incarnation du personnage.</p>
  <div class="stats">${metrics.map(([count,title,key])=>{
      const tag = count && key?'button':'div';
      return `<${tag} ${tag==='button'?'data-filter="'+key+'"':''}><span class="serif">${n(count)}</span>
      <strong>${title} ${tag==='button'?arrow:''}</strong><br><small>${pct(count,t.subjects,2)} des personnages</small></${tag}>`;
    }).join('')}</div>
  <small>Ces indicateurs peuvent se recouper. Un visuel local sert de support de comparaison.</small>
  <section class="box"><h3>Créations originales du projet</h3>
    <p class="intro">Le contrôle rapproche les références d’identité examinées, les fichiers locaux et leurs empreintes.</p>
    <button data-filter="verified">Personnages avec une référence interne vérifiée
      <strong>${originalRefs.verified} / ${originalRefs.subjects} · ${pct(originalRefs.verified,originalRefs.subjects,2)} ${arrow}</strong></button>
    <button data-filter="ocIllustrated">Personnages avec au moins une illustration
      <strong>${n(originals.subjectsIllustrated)} / ${n(originalRefs.subjects)} · ${pct(originals.subjectsIllustrated,originalRefs.subjects,2)} ${arrow}</strong></button>
    <button data-filter="ocPortrait">Portraits CG01 disponibles
      <strong>${n(originals.portraits)} / ${n(originals.portraitsApplicable)} · ${pct(originals.portraits,originals.portraitsApplicable,2)} ${arrow}</strong></button>
    <button data-filter="ocComplete">Séries complètes
      <strong>${n(originals.subjectsComplete)} / ${n(originalRefs.subjects)} · ${pct(originals.subjectsComplete,originalRefs.subjects,2)} ${arrow}</strong></button>
    <button data-filter="oc">Illustrations disponibles
      <strong>${n(originals.available)} / ${n(originals.applicable)} · ${pct(originals.available,originals.applicable,2)} ${arrow}</strong></button>
    ${originals.unproduced?`<button data-filter="ocMissing">Illustrations à produire
      <strong>${n(originals.unproduced)} / ${n(originals.applicable)} · ${pct(originals.unproduced,originals.applicable,2)} ${arrow}</strong></button>
    <button data-filter="ocReady">Prêtes à produire parmi les images manquantes
      <strong>${n(originals.readyForGeneration)} / ${n(originals.unproduced)} · ${pct(originals.readyForGeneration,originals.unproduced,2)} ${arrow}</strong></button>`
      :`<p class="queue-note">Toutes les illustrations applicables des ${originalRefs.subjects} personnages originaux sont disponibles. La validation visuelle reste suivie séparément.</p>`}
  </section>
  <section class="box"><h3>État de l’évaluation</h3>
    <p class="intro">Un statut par personnage. Chaque ligne ouvre les dossiers concernés.</p>
    ${q.map((v,i)=>{
      const count = people.filter(r=>r.qa===i).length;
      return `<button data-filter="q${i}"><span>${v}</span><strong>${n(count)} · ${pct(count,t.subjects,2)} ${arrow}</strong></button>`;
    }).join('')}</section>
  <section class="box"><h3>Corrections des images publiées</h3>
    <p class="intro">La galerie conserve l’image actuelle quand une correction est en attente ou refusée. Elle compte une seule fois dans le volume disponible.</p>
    ${people.map(r=>Array.from(r.c,(c,i)=>'CD'.includes(c)
      ? `<button data-profile="${h(r.id)}">${h(r.name)} · ${slots[i]}<strong>${c==='C'?'Correction refusée':'Correction demandée'} ${arrow}</strong></button>`
      : '').join('')).join('')}</section>`;
}

function galleryCard(index,compare=false) {
  const [id,slot,file,,lot,title] = art[index];
  const r = get(id);
  const card = `<button data-art="${index}">
    <img loading="lazy" decoding="async" src="images/${file}" alt="${h(r.name)} · ${h(title)}" width="1536" height="2048">
    <span class="code">${slots[slot]}${lot==='new'?'<span class="recent">Apogée</span>':''}</span>
    <strong>${h(compare?r.name:title)}</strong><small>${h(compare?title:titles[index])}</small></button>`;
  if (!compare) return card;
  return `<article>${card}<small>${h(r.u)}</small>
    <button class="link" data-profile="${h(id)}" aria-label="Fiche de ${h(r.name)}">
      Fiche · ${r.done}/${r.total} ${arrow}</button></article>`;
}

function contactSheet(indices,title,portraits=false) {
  const universes = new Set(indices.map(i=>get(art[i][0]).u));
  return `<div class="line art-hd"><div><h3>${h(title)}</h3>
    <small>${indices.length} ${indices.length===1?'personnage':'personnages'} · ${universes.size} univers</small></div>
    ${portraits?`<button class="pill" data-filter="portrait">Voir les fiches ${arrow}</button>`:''}</div>
    <div class="gallery portraits">${indices.map(i=>galleryCard(i,true)).join('')}</div>`;
}

function galleryRows(visible) {
  if (theme!=='' || cohort==='portraits') {
    const portraits = cohort==='portraits';
    return contactSheet(visible,portraits?'Premiers portraits':slots[theme]+' · '+names[theme],portraits);
  }
  // In Essor only CG01 was available for the eight characters. Preserve their
  // original contact sheet without duplicating it in the complete series.
  const onlyPortrait = id=>portraitIds.includes(id) && (cohort==='essor' || !apogee.includes(id));
  const portraits = visible.filter(i=>onlyPortrait(art[i][0]));
  const regular = cast.filter(id=>!onlyPortrait(id) && visible.some(i=>art[i][0]===id));
  return regular.map(id=>{
    const r = get(id);
    const group = visible.filter(i=>art[i][0]===id);
    const complete = fullSeries.includes(id) && group.length===slots.length;
    return `<div class="line art-hd"><div><h3>${h(r.name)}</h3>
      <small>${h(r.u)} · ${group.length} ${group.length===1?'image':'images'}${complete?' · série complète':' dans cette sélection'}</small></div>
      <div class="flex">
      ${!complete && fullSeries.includes(id)?`<button class="pill" data-album="${h(id)}">Série complète ${arrow}</button>`:''}
      <button class="pill" data-profile="${h(id)}">Fiche · ${r.done}/${r.total} ${arrow}</button></div></div>
      <div class="gallery">${group.map(i=>galleryCard(i)).join('')}</div>`;
  }).join('') + (portraits.length ? contactSheet(portraits,'Premiers portraits',true) : '');
}

function showArt() {
  const group = collection.filter(i=>inGroup(i,cohort));
  const byHero = group.filter(i=>!hero || art[i][0]===hero);
  const visible = byHero.filter(i=>theme==='' || art[i][1]===+theme);
  const amount = art.filter(row=>row[4]==='new').length;
  const first = portraitIds.length && !apogee.length ? `, ${portraitIds.length} premiers portraits` : '';
  const costume = cast.includes('mj_performer') ? ' et la CG13 de King of Pop Avatar' : '';
  const option = (key,label,total) => total ? `<option value="${h(key)}">${h(label)} · ${total}</option>` : '';
  const tabs = (label,items)=>`<div class="groups" role="group" aria-label="${label}">
    <span class="group-title">${label}</span>
    ${items.map(([key,text,count])=>`<button class="pill" data-group="${key}" aria-pressed="${cohort===key}">${h(text)} · ${count}</button>`).join('')}
  </div>`;
  const selection = key=>['all','series','portraits'].includes(key);
  main.innerHTML = `<div class="line art-title"><h2>Galerie<span class="aux"> des illustrations</span></h2>
    <output>${n(visible.length)} ${visible.length===1?'image':'images'}</output></div>
    <p class="intro art-copy">${fullSeries.length} séries de ${slots.length} images${first}${costume}. ${amount?`Apogée ajoute ${amount} scènes aux ${apogee.length} portraits d’Essor. `:''}<span class="aux">Choisis un personnage ou compare un même thème entre plusieurs univers.</span></p>
    ${tabs('Sélection',lots.filter(([key])=>selection(key)))}
    ${tabs('Lot',lots.filter(([key])=>!selection(key)))}
    <div class="art-pickers">
      <label class="mobile-group">Sélection
        <select id="pick-group">${lots.map(([key,label,count])=>option(key,label,count)).join('')}</select></label>
      <label>Personnage<select id="pick-hero"><option value="">Tous les personnages</option>
        ${cast.map(id=>option(id,get(id).name,group.filter(i=>art[i][0]===id).length)).join('')}</select></label>
      <label>Thème<select id="pick-theme"><option value="">Tous les thèmes</option>
        ${slots.map((slot,s)=>option(s,slot+' · '+names[s],byHero.filter(i=>art[i][1]===s).length)).join('')}</select></label>
    </div>${galleryRows(visible)}`;
  const groups = $('#pick-group'), picker = $('#pick-hero'), themes = $('#pick-theme');
  groups.value = cohort;
  groups.onchange = ()=>{
    chooseGroup(groups.value);
    $('#pick-group').focus({preventScroll:true});
  };
  picker.value = hero;
  themes.value = theme;
  picker.onchange = ()=>{
    hero = picker.value;
    // Retain the selected theme when switching characters whenever it exists.
    if (theme!=='' && !group.some(i=>(!hero || art[i][0]===hero) && art[i][1]===+theme)) theme='';
    showArt();
    $('#pick-hero').focus({preventScroll:true});
  };
  themes.onchange = ()=>{
    theme = themes.value;
    showArt();
    $('#pick-theme').focus({preventScroll:true});
  };
}
function chooseGroup(key) {
  hero = theme = '';
  cohort = key;
  showArt();
}
function openArt(index) {
  current = (index+viewer.length)%viewer.length;
  const idx = viewer[current];
  const [id,i,file] = art[idx], r = get(id);
  const name = `${r.name} · ${art[idx][5]}`;
  if (!zoom.open) zoom.innerHTML = `<div class="line"><strong></strong><button class="pill" aria-label="Fermer" data-close>×</button></div>
    <a class="image" target="_blank" rel="noopener" title="Ouvrir l’image originale"><img alt="" aria-describedby="caption"></a>
    <p class="caption" id="caption"></p>
    <div class="line"><button class="pill" data-step="-1" aria-label="Image précédente"><i class=prev aria-hidden=true></i></button>
      <div style="text-align:center"><span aria-live="polite"></span>
        <a class="orig" target="_blank" rel="noopener">Pleine résolution</a></div>
      <button class="pill" data-step="1" aria-label="Image suivante"><i class=next aria-hidden=true></i></button></div>`;
  $('#zoom strong').textContent = name;
  $('#zoom .orig').href = $('#zoom .image').href = $('#zoom img').src = 'images/'+file;
  $('#zoom img').alt = name;
  $('#caption').textContent = art[idx][6];
  $('#zoom span').textContent = `${slots[i]} · ${current+1} / ${viewer.length}`;
  if (!zoom.open) zoom.showModal();
}
function render(scroll=true) {
  document.querySelectorAll('nav button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.view===mode));
  ({people:showPeople, work:showWork, themes:showThemes, quality:showQuality, gallery:showArt})[mode]();
  if (scroll) {
    main.focus({preventScroll:true});
    main.scrollIntoView();
  }
}
document.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  const d = button.dataset;
  if ('close' in d) return button.closest('dialog').close();
  if ('step' in d) return openArt(current+Number(d.step));
  if ('art' in d) {
    // Keep arrow navigation local to the selected delivery or profile.
    const area = button.closest('dialog') || main;
    viewer = Array.from(area.querySelectorAll('[data-art]'),el=>+el.dataset.art);
    return openArt(viewer.indexOf(+d.art));
  }
  if ('profile' in d) return openProfile(d.profile);
  if ('nearest' in d) {
    reset();
    mode = 'people';
    kind = 2;
    filter = d.nearest==='ready' ? 'allReady' : '';
    order = 'done';
    return render();
  }
  if ('album' in d) {
    if (profile.open) profile.close();
    mode='gallery';
    cohort='all';
    hero=d.album;
    theme='';
    return render();
  }
  if ('group' in d) {
    chooseGroup(d.group);
    $('.groups [aria-pressed=true]').focus({preventScroll:true});
    return;
  }
  if ('kind' in d) {
    kind = +d.kind;
    page = 0;
    return results();
  }
  if ('page' in d) {
    page += Number(d.page);
    results();
    $('.tools').scrollIntoView({block:'center'});
    $('.row').focus({preventScroll:true});
    return;
  }
  if ('reset' in d) reset();
  if ('filter' in d) {
    reset();
    filter = d.filter;
    mode = 'people';
    order = 'few';
  }
  if ('view' in d) {
    mode = d.view;
    if (mode==='gallery') { cohort='all'; hero=theme=''; }
  }
  render();
});
zoom.addEventListener('keydown',e=>{
  if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
    e.preventDefault();
    openArt(current+(e.key==='ArrowLeft'?-1:1));
  }
});
// A horizontal swipe on the artwork changes the image. Preserve pinch zoom,
// vertical scrolling and the link to the original on short taps.
let swipeStart;
zoom.addEventListener('touchstart',e=>{
  swipeStart = e.touches.length===1 && e.target.closest('.image') ? e.touches[0] : null;
}, {passive:true});
zoom.addEventListener('touchcancel',()=>{swipeStart=null});
zoom.addEventListener('touchend',e=>{
  const start = swipeStart;
  swipeStart = null;
  if (!start || e.touches.length || !e.changedTouches.length || viewer.length<2) return;
  const end = e.changedTouches[0], dx=end.clientX-start.clientX, dy=end.clientY-start.clientY;
  if (Math.abs(dx)>48 && Math.abs(dx)>1.5*Math.abs(dy)) {
    if (e.cancelable) e.preventDefault();
    openArt(current+(dx<0?1:-1));
  }
}, {passive:false});
render(false);
</script>
</body></html>
"""


if __name__ == "__main__":
    main()
