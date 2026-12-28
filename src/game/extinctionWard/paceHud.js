export function paceMarkup(t){
  const button=(key,text,title)=>'<button type="button" data-do="'+key+'"'+(title?' aria-label="'+title+'" title="'+title+'"':'')+'>'+text+'</button>';
  const move=(key,text,title)=>'<button type="button" data-hold="'+key+'" aria-label="'+title+'">'+text+'</button>';
  return `
    <canvas class="pa-view" width="960" height="540" tabindex="-1" aria-label="${t('Vue subjective. Glisser pour regarder.','First person. Drag to look.')}"></canvas>
    <div class="pa-shade"></div>
    <div class="pa-head">
      <div class="pa-name"><small><span>Extinction  /  </span>${t('Les quatre approches','Four approaches')}</small>
      <strong data-pa="name"></strong></div>
      <div data-pa="clock"></div>
      ${button('pause','<i aria-hidden="true"></i>',t('Pause · P','Pause · P'))}
      ${button('exit','×',t('Quitter la séance','Exit practice'))}
    </div>
    <div class="pa-hud" hidden>
      <div class="pa-heading"><b data-pa="direction"></b><span data-pa="lead"></span></div>
      <div class="pa-sight" aria-hidden="true"></div>
      <div class="pa-pad">
        ${move('up','↑',t('Avancer','Forward'))}
        ${move('west','←',t('Pas à gauche','Step left'))}
        ${move('down','↓',t('Reculer','Back'))}
        ${move('east','→',t('Pas à droite','Step right'))}
      </div>
      <div class="pa-look">
        ${move('left','↶',t('Tourner à gauche','Turn left'))}
        ${move('right','↷',t('Tourner à droite','Turn right'))}
      </div>
      <div class="pa-watch" hidden>
        <span data-pa="mode"></span>${button('take',t('Reprendre','Take over'))}
      </div>
      <div class="pa-controls" data-pa="controls"></div>
    </div>
    <div class="pa-plot"><canvas width="372" height="704" data-pa="map" aria-label="${t('Carte du chemin','Approach map')}"></canvas></div>
    <section class="pa-card">
      <div class="pa-pane">
        <div class="pa-selection">
          <div class="pa-stamp"><b data-pa="outcome"></b><span data-pa="ladder"></span></div>
          <h2 tabindex="-1" data-pa="title"></h2>
          <p data-pa="result" role="status"></p>
          <div class="pa-targets" role="group" aria-label="${t('Destination','Target')}">
            ${['1','2','A','B'].map((n,i)=>button('goal-'+i,n)).join('')}
          </div>
        </div>
        <div class="pa-settings">
          <label><span>${t('Quartier','District')}</span><select data-pa="world"></select></label>
          <label><span>${t('Terrain','Field')}</span><select data-pa="mission"></select></label>
        </div>
        <p class="pa-tip" data-pa="tip"></p>
        <div class="pa-best"><span>${t('Record','Best')}</span><b data-pa="best"></b></div>
        <div class="pa-preferences">
          ${button('engine','WebGL')}${button('signs',t('Flèches','Arrows'))}
          ${button('radar',t('Plan','Map'))}
        </div>
        <div class="pa-help">${t('ZQSD ou WASD pour marcher, ← → pour tourner. Glisse sur le paysage pour viser. P met en pause et R relance l’essai. À la manette, utilise les deux sticks et A pour démarrer.',
          'Walk with WASD or ZQSD. Turn with ← → or drag the view. P pauses and R restarts. On a controller, use both sticks and A to start.')}</div>
      </div>
      <div class="pa-cta">
        ${button('resume',t('Reprendre','Resume'))}
        ${button('run',t('Démarrer','Start'))}
        ${button('demo',t('Démo','Demo'))}
        ${button('review',t('Revoir','Replay'))}
        ${button('back',t('Trajets','Routes'))}
      </div>
    </section>
  `;
}

export function paintTrail(canvas,l,show){
  const c=canvas.getContext('2d'),a=l.arena,s=l.state;
  const x=k=>93+k*10,y=k=>309-k*10;
  c.setTransform(2,0,0,2,0,0);
  c.fillStyle='#061725dc';c.clearRect(0,0,186,352);
  c.fillRect(0,0,186,352);
  c.fillStyle='#11344a';
  c.fillRect(x(a.minX),y(a.maxY),150,294);
  c.lineCap=c.lineJoin='round';
  c.beginPath();
  for(let i=0;i<8;i++){
    c.moveTo(x(-7+2*i),y(a.minY));c.lineTo(x(-7+2*i),y(a.maxY));
  }
  for(let i=0;i<15;i++){
    c.moveTo(x(a.minX),y(i*2));c.lineTo(x(a.maxX),y(i*2));
  }
  c.lineWidth=.85;c.strokeStyle='#224559';c.stroke();
  for(const b of s.arena.obstacles){
    const u=x(b.x),v=y(b.y+b.h);
    c.fillStyle=b.shutter?'#f68e9e':b.kind==='barrier'?'#86a5b4':'#557a9b';
    c.fillRect(u,v,b.w*10,b.h*10);
    c.fillStyle='#c1e1ea';c.fillRect(u,v,b.w*10,1.35);
  }
  for(const b of a.boostPads){
    const u=x(b.x),v=y(b.y+b.h);
    c.fillStyle='#23596c';c.fillRect(u,v,b.w*10,b.h*10);
    c.strokeStyle='#86dfec';c.lineWidth=2;
    c.beginPath();c.moveTo(u+3,v+8);c.lineTo(u+9,v+2);c.lineTo(u+15,v+8);c.stroke();
  }
  if(show){
    c.beginPath();
    for(const p of l.points)c.lineTo(x(p.wx),y(p.wy));
    c.strokeStyle='#051223';c.lineWidth=4;c.stroke();
    c.strokeStyle='#ffcf80';c.lineWidth=2;c.setLineDash([6,5]);c.stroke();c.setLineDash([]);
  }
  c.font='800 16px system-ui';c.textAlign='center';c.textBaseline='middle';
  for(const [i,p] of [...a.circles,...a.gates].entries()){
    const u=x(p.wx),v=y(p.wy),active=i===l.index;
    c.beginPath();c.arc(u,v,active?13:10,0,Math.PI*2);
    c.fillStyle=active?'#ffcd77':i<2?'#91f9d1':'#c6b8ff';c.fill();
    c.lineWidth=2;c.strokeStyle='#061725';c.stroke();
    c.fillStyle='#061725';c.fillText('12AB'[i],u,v+.4);
  }
  c.save();
  c.translate(x(s.px),y(s.py));c.rotate(s.angle);
  c.beginPath();c.moveTo(0,0);c.arc(0,0,40,-2.14,-1);c.closePath();c.fillStyle='#95eee857';c.fill();
  c.beginPath();c.moveTo(0,-12);c.lineTo(9,8);c.lineTo(0,4);c.lineTo(-9,8);c.closePath();
  c.lineWidth=2;c.strokeStyle='#062235';c.fillStyle='#fffcec';c.stroke();c.fill();
  c.restore();
}
