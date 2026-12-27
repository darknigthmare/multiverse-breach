// Consume the exact pose commands used by the game. Keep art at its native
// coordinates so a layer edited separately still snaps to every other layer.
export function makeSuitVectors({crossingBox,crossingLayers,crossingCommands,fallOffset,materialStops,edgeInk}) {
  const {w,h,x,y,foot}=crossingBox;
  const number=n=>String(Math.round(n*1e6)/1e6);
  const title=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function metal(item,palette,id) {
    return '<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="-24" y1="-28" x2="20" y2="19">'+
      materialStops[item.finish].map(([pos,name])=>'<stop offset="'+pos+'" stop-color="'+palette[name]+'"/>').join('')+
      '</linearGradient></defs>';
  }
  function paths(commands,gradient) {
    let transform,group='';
    for(const [,matrix,colour,d,edge] of commands){
      if(transform!==matrix){
        if(transform)group+='</g>';
        const [tx,ty,angle,sx,sy]=matrix.map(number);
        group+='<g transform="translate('+tx+' '+ty+') rotate('+angle+') scale('+sx+' '+sy+')">';
        transform=matrix;
      }
      group+='<path d="'+d+'" fill="'+(colour==='metal'?'url(#'+gradient+')':colour)+'"'+
        (edge?' stroke="'+edgeInk+'" stroke-width="'+number(edge)+'"':'')+'/>';
    }
    return group+(transform?'</g>':'');
  }
  return function patterns(item,skin,row=null,col=null){
    const sheet=row===null&&col===null;
    const valid=n=>Number.isInteger(n)&&n>=0&&n<8;
    if(!sheet&&(!valid(row)||!valid(col)))throw RangeError('Invalid pose');
    const width=sheet?w*8:w,height=sheet?h*8:h;
    const id='nexus-'+item.heroId.replace(/[^a-z0-9_]/gi,'-')+(item.guest?'-cross':'-home');
    const tiles=Object.fromEntries(crossingLayers.map(name=>[name,[]]));
    let palette;
    for(let i=0;i<(sheet?64:1);i++){
      const r=sheet?i>>3:row,k=sheet?i%8:col;
      const pose=crossingCommands(item,r,k,skin);
      const dx=x+(sheet?w*k:0),dy=y+(sheet?h*r:0)+(r===7?fallOffset(item,k,pose):0);
      const angle=number(-pose.drop*1.35*180/Math.PI);
      const commands=Object.fromEntries(crossingLayers.map(name=>[name,[]]));
      let order=0;
      for(const cmd of pose.commands){
        const index=crossingLayers.indexOf(cmd[0]);
        if(index<order)throw Error('Unsupported layer order');
        commands[cmd[0]].push(cmd);
        order=index;
      }
      palette=pose.palette;
      for(const plane of crossingLayers){
        tiles[plane].push('<g id="'+id+'-'+plane+'-'+r+'-'+k+'" transform="translate('+dx+' '+dy+') rotate('+angle+')">'+
          paths(commands[plane],id+'-metal')+'</g>');
      }
    }
    const defs=metal(item,palette,id+'-metal');
    const groups=Object.fromEntries(crossingLayers.map(name=>[name,
      '<g id="'+id+'-'+name+'" inkscape:groupmode="layer" inkscape:label="'+name+'">\n'+tiles[name].join('\n')+'\n</g>']));
    return function output(layer='all'){
      if(layer!=='all'&&!crossingLayers.includes(layer))throw RangeError('Invalid layer');
      const layers=layer==='all'?crossingLayers:[layer];
      return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" '+
        'width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" stroke-linejoin="round" stroke-linecap="round">\n'+
        '<title>'+title(item.name.fr)+' · '+layer+'</title>\n<desc>Cell '+w+' × '+h+' · pivot '+x+', '+foot+'</desc>\n'+defs+'\n'+
        layers.map(name=>groups[name]).join('\n')+'\n</svg>\n';
    };
  };
}
