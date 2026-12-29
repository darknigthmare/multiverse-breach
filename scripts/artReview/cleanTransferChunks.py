#!/usr/bin/env python3
"""Remove only old transfer chunks whose exact PNG bytes are already in Git."""
import argparse,base64,hashlib,json,re,shutil,subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];GALLERY=ROOT/'docs/dev/art-review'
PREFIXES=('mb-stage07-raw-','mb-stage06-raw-','mb-stage-chunks-','bulk-char-chunks-','w06-bulk-char-chunks-')
def sha(b):return hashlib.sha256(b).hexdigest()
def run(apply):
    known={}
    def walk(v):
        if isinstance(v,dict):
            if v.get('src') and v.get('sha256'):known.setdefault(v['sha256'],[]).append(v['src'])
            for x in v.values():walk(x)
        elif isinstance(v,list):
            for x in v:walk(x)
    walk(json.loads((GALLERY/'bulk-production.json').read_text()))
    records=[]
    for folder in Path('/tmp').iterdir():
        if folder.is_symlink() or not folder.is_dir() or not folder.name.startswith(PREFIXES):continue
        files=sorted(folder.iterdir())
        if not files or any(f.is_symlink() or not f.is_file() or not re.fullmatch(r'\d+',f.name) for f in files):continue
        joined=b''.join(f.read_bytes() for f in files)
        try:raw=joined if joined.startswith(b'\x89PNG\r\n\x1a\n') else base64.b64decode(joined,validate=True)
        except ValueError:continue
        digest=sha(raw);verified=None
        for src in known.get(digest,[]):
            path=(GALLERY/src).resolve()
            if not path.is_relative_to(GALLERY.resolve()) or not path.is_file() or sha(path.read_bytes())!=digest:continue
            relative=path.relative_to(ROOT).as_posix()
            proof=subprocess.run(['git','show','HEAD:'+relative],cwd=ROOT,capture_output=True)
            if proof.returncode==0 and sha(proof.stdout)==digest:verified=relative;break
        if not verified:continue
        size=sum(f.stat().st_size for f in files)
        records.append({'temporaryDirectory':str(folder),'bytes':size,'nativePngSha256':digest,'committedNativePng':verified})
        if apply:shutil.rmtree(folder)
    report={'scope':'Old numeric binary/base64 transfer chunks only. Every assembled PNG verified against its exact committed Git copy. Native PNGs, sources, receipts, QA and archives retained.','applied':apply,'directories':len(records),'bytes':sum(r['bytes'] for r in records),'records':records}
    path=Path('/tmp/mb-old-transfer-cleanup'+('-applied' if apply else '-plan')+'.json');path.write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps({k:v for k,v in report.items() if k!='records'}))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--apply',action='store_true');run(p.parse_args().apply)
