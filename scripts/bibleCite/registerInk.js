export const ink='#091c2a',ice='#89e5ff',mint='#83f5c1',paper='#fff2d6',sun='#ffbf67',plum='#f49fb3';
export const number=x=>Math.round(x*100)/100;
export const attr=text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&apos;');
export const tag=(name,a,b='')=>'<'+name+Object.entries(a).map(([k,v])=>' '+k+'="'+attr(v)+'"').join('')+'>'+b+'</'+name+'>';
export const group=(id,content,options={})=>tag('g',{id,...options},content);
export const rect=(x,y,w,h,fill,rx=0)=>tag('rect',{x:number(x),y:number(y),width:number(w),height:number(h),fill,rx});
export const trail=(d,stroke,w=2,dash='none')=>tag('path',{d,fill:'none',stroke,'stroke-width':w,
  'stroke-dasharray':dash,'stroke-linecap':'round','stroke-linejoin':'round'});
export const piece=(d,fill)=>tag('path',{d,fill});
export const polygon=(list,fill)=>piece('M'+list.map(([x,y])=>number(x)+' '+number(y)).join('L')+'Z',fill);
export const spot=(x,y,r,fill)=>tag('circle',{cx:number(x),cy:number(y),r,fill});
export function label(x,y,size,title,fill,anchor='middle'){
  return tag('text',{x:number(x),y:number(y),fill,'font-size':size,'text-anchor':anchor,
    'font-family':'system-ui, sans-serif','font-weight':'750'},attr(title));
}
export function pin(x,y,name,fill,r=21){
  return spot(x,y,r+4,ink)+spot(x,y,r,fill)+label(x,y+r*.412,Math.round(r*1.17),name,ink);
}
export function xml(w,h,text,layers){
  return tag('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:'0 0 '+w+' '+h,width:w,height:h,
    role:'img','aria-label':text},tag('title',{},attr(text))+layers);
}
