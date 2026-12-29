#!/usr/bin/env python3
"""Share storage between byte-identical immutable images; every path stays present.
Run with image writers paused. Neither PNG pixels nor permissions are changed.
"""
import argparse,hashlib,json,os,stat,datetime
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2];ASSETS=ROOT/'docs/dev/art-review/assets'
p=argparse.ArgumentParser(description=__doc__);p.add_argument('--plan',type=Path,required=True);p.add_argument('--receipt',type=Path,required=True);args=p.parse_args();assert not args.receipt.exists()
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
changes=[];saved=0
for group in json.loads(args.plan.read_text()):
    paths=[(ROOT/s).resolve() for s in group['paths']]
    assert all(path.is_relative_to(ASSETS) and path.is_file() and not path.is_symlink() for path in paths)
    modes={}
    for path in paths:
        info=path.stat();assert info.st_size==group['bytes'] and sha(path)==group['sha256']
        modes.setdefault((stat.S_IMODE(info.st_mode),info.st_uid,info.st_gid,info.st_dev),[]).append(path)
    for candidates in modes.values():
        native=candidates[0];before={(x.stat().st_dev,x.stat().st_ino) for x in candidates}
        for path in candidates[1:]:
            if path.stat().st_ino==native.stat().st_ino:continue
            assert sha(path)==sha(native)==group['sha256']
            temporary=path.with_name('.'+path.name+'.verified-link-'+str(os.getpid()));assert not temporary.exists()
            os.link(native,temporary)
            assert sha(temporary)==group['sha256']
            os.replace(temporary,path)
            assert sha(path)==group['sha256'] and stat.S_IMODE(path.stat().st_mode)==stat.S_IMODE(native.stat().st_mode)
            changes.append({'path':str(path.relative_to(ROOT)),'sharesImmutableBytesWith':str(native.relative_to(ROOT)),'sha256':group['sha256'],'bytes':group['bytes']})
        after={(x.stat().st_dev,x.stat().st_ino) for x in candidates};saved+=group['bytes']*(len(before)-len(after))
receipt={'atUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'scope':'Filesystem storage deduplication only. Every existing image path, exact bytes and permissions remain; no art editing, file removal, Git history change, archive deletion or regeneration. Future art corrections must use new immutable paths.','linkedPaths':len(changes),'estimatedBytesRecovered':saved,'changes':changes}
args.receipt.parent.mkdir(parents=True,exist_ok=True);args.receipt.write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({'linkedPaths':len(changes),'estimatedBytesRecovered':saved,'receipt':str(args.receipt)}))
