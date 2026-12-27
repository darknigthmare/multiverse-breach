// Carry only the fields shared by the activity guides. A trial's local
// flags (e.g. ?maps or ?venelles) must not open another page's panels.
export function routeLink(page,selection={},anchor=''){
  const source=new URLSearchParams(location.search);
  const fields=new URLSearchParams();
  for(const key of ['world','driver','suit','lang']){
    if(source.get(key))fields.set(key,source.get(key));
  }
  for(const [key,value] of Object.entries(selection)){
    if(value)fields.set(key,value);
  }
  return page+'.html'+(fields.size?'?'+fields:'')+anchor;
}
