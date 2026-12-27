// Street, rooftops and station floors share the same camera and tap coordinates.
export const arcWidth=43,arcHeight=19;
export const arcX=p=>p%arcWidth,arcY=p=>Math.floor(p/arcWidth);
export const tileAt=(x,y)=>x+y*arcWidth;
export const delta={L:-1,R:1,U:-arcWidth,D:arcWidth};
export const stepsBetween=(p,q)=>Math.abs(arcX(p)-arcX(q))+Math.abs(arcY(p)-arcY(q));
