#!/usr/bin/env python3
"""Reduce a read-only reference checkout's duplicates without removing any art.
Only clean HEAD/index image copies are eligible. Original library and generated
images remain untouched; current project assets remain regular native files.
Receipt contains each reversible cache link and its exact retained native hash.
"""
import argparse,json,hashlib,os,stat,subprocess,datetime,shutil
from pathlib import Path
repo=Path('/workspace/multiverse-latest');library=Path('/workspace/multiverse-breach/public')
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--plan',type=Path,required=True);p.add_argument('--receipt',type=Path,required=True);p.add_argument('--limit',type=int);a=p.parse_args();assert not a.receipt.exists()
plan=json.loads(a.plan.read_text());plan=plan[:a.limit] if a.limit else plan
head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=repo).decode().strip();status=subprocess.check_output(['git','status','--porcelain','--untracked-files=no'],cwd=repo)
flags=subprocess.check_output(['git','ls-files','-v','-z','public'],cwd=repo);skip={part[2:].decode() for part in flags.split(b'\0') if part and part[:1].upper()==b'S'};assume={part[2:].decode() for part in flags.split(b'\0') if part and chr(part[0]).islower()}
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
linked=[];before=shutil.disk_usage('/workspace').free
intent=a.receipt.with_suffix('.intent.json');intent.parent.mkdir(parents=True,exist_ok=True);intent.write_text(json.dumps({'status':'planned','sourceHead':head,'scope':'Auxiliary read-only reference cache; restore regular files and index flags before editing or changing its ref. Original generated images and current project are untouched.','links':plan},indent=2)+'\n')
for row in plan:
    path=Path(row['sourceCachePath']);native=Path(row['retainedLibraryNative']);relative=str(path.relative_to(repo))
    assert native.is_relative_to(library) and native.is_file() and not native.is_symlink()
    if path.is_symlink():
        assert path.resolve()==native.resolve() and sha(path)==row['sha256']
        subprocess.run(['git','update-index','--assume-unchanged','--',relative],cwd=repo,check=True)
        linked.append({**row,'wasSkipWorktree':False,'wasAssumeUnchanged':False});continue
    assert path.is_file() and sha(path)==sha(native)==row['sha256']
    # The plan already proved exact HEAD/index blob or LFS-pointer equivalence.
    raw=subprocess.check_output(['git','ls-files','--stage','--',relative],cwd=repo).split()
    assert raw[1].decode()==row['headBlob'] and raw[2]==b'0'
    subprocess.run(['git','update-index','--assume-unchanged','--',relative],cwd=repo,check=True)
    temporary=path.with_name('.'+path.name+'.reference-cache-link-'+str(os.getpid()));assert not temporary.exists()
    temporary.symlink_to(native)
    assert sha(temporary)==row['sha256']
    os.replace(temporary,path)
    assert sha(path)==row['sha256']
    linked.append({**row,'wasSkipWorktree':relative in skip,'wasAssumeUnchanged':relative in assume})
assert subprocess.check_output(['git','rev-parse','HEAD'],cwd=repo).decode().strip()==head
assert subprocess.check_output(['git','status','--porcelain','--untracked-files=no'],cwd=repo)==b''
receipt={'atUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sourceRepository':str(repo),'sourceHeadUnchanged':head,'scope':'Auxiliary reference checkout cache only. Every exact image remains readable at its original path and in the retained original library. Clean unchanged HEAD/index images only; user edits excluded. Generated originals, current project PNGs, Git objects, branches and archives untouched.','linkedImages':len(linked),'workspaceFreeBefore':before,'workspaceFreeAfter':shutil.disk_usage('/workspace').free,'restoration':'For each entry, copy retainedLibraryNative to a new temporary regular file next to sourceCachePath, verify sha256, chmod to recorded mode, replace the cache symlink atomically. Clear skip-worktree only when wasSkipWorktree is false; clear assume-unchanged only when wasAssumeUnchanged is false. This auxiliary reference checkout must remain read-only until restoration. No image regeneration is required.','links':linked}
a.receipt.parent.mkdir(parents=True,exist_ok=True);a.receipt.write_text(json.dumps(receipt,indent=2)+'\n');(repo/'.git/REFERENCE_IMAGE_CACHE.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({k:receipt[k] for k in ['linkedImages','workspaceFreeBefore','workspaceFreeAfter']}))
