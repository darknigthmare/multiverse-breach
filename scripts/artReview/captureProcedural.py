#!/usr/bin/env python3
"""Capture the existing procedural renderers as reproducible QA references."""
import base64, hashlib, json, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[2];GALLERY=ROOT/'docs/dev/art-review'
FOLDER=GALLERY/'assets/continuous/procedural'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
data=json.loads((FOLDER/'fixtures.json').read_text())
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(FOLDER)))
threading.Thread(target=server.serve_forever,daemon=True).start()
captures=[]
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        page=browser.new_page();page.goto(f'http://127.0.0.1:{server.server_port}/fixtures.json')
        for fixture in data['fixtures']:
            result=page.evaluate('''async f=>{const c=document.createElement('canvas');c.width=c.height=1024;const ctx=c.getContext('2d');const mod=await import('./source/'+(f.model==='hunt'?'huntArt.js':'sutureArt.js'));if(f.model==='hunt')mod.drawHuntBeast(ctx,f.site,512,840,520,f.phase,0,0,false,0,0);else mod.drawSuture(ctx,{site:f.site,seed:f.seed},f.shard,512,840,520,0,false,false);return c.toDataURL('image/png').split(',')[1]}''',fixture)
            raw=base64.b64decode(result);name=fixture['id']+'-renderer-reference.png';path=FOLDER/name
            if path.exists() and path.read_bytes()!=raw: raise ValueError('Reference changed: '+name)
            path.write_bytes(raw)
            captures.append({**fixture,'reference':{'src':'assets/continuous/procedural/'+name,'sha256':hashlib.sha256(raw).hexdigest(),'width':1024,'height':1024,'method':'Exact existing Canvas renderer at time0, tier0, neutral state; QA reference only.'}})
        browser.close()
finally: server.shutdown()
out={'sourceCommit':data['sourceCommit'],'scope':data['scope'],'sources':data['sources'],'captures':captures}
path=FOLDER/'captures.json';path.write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
chosen=[f for f in captures if f.get('phase',1)==1]
sheet=Image.new('RGB',(1400,((len(chosen)+3)//4)*350),'#202936');draw=ImageDraw.Draw(sheet)
for n,f in enumerate(chosen):
    im=Image.open(GALLERY/f['reference']['src']).convert('RGBA');im.thumbnail((330,310))
    x=(n%4)*350;y=(n//4)*350;sheet.paste(im,(x+(350-im.width)//2,y+32),im);draw.text((x+8,y+8),f['id'],fill='white')
sheet.save(FOLDER/'renderer-model-contact.png');print(json.dumps({'captures':len(captures),'models':len(chosen)}))
