// The survey and both games share the same 3 by 3 plinth, in metres.
// Leave a rim around each building and keep its original proportions.
export function monumentScale({width,depth,height}){
  return Math.min(10.36/Math.max(width,depth),22/height);
}

export function monumentSize(prop){
  const k=monumentScale(prop);
  return {unit:'metre',width:k*prop.width,height:k*prop.height,depth:k*prop.depth};
}
