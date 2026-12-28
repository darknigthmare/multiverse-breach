import { deliveryRoutes } from './balconyRoutes.js';
import { checkLap } from './balconyBook.js';

export function postTime(id){
  return deliveryRoutes[id.slice(-8)]?.[1]??null;
}

export function postLap(id){
  const record=deliveryRoutes[id.slice(-8)];
  if(!record)return null;
  const score=checkLap(id,record[0]);
  return score?.hits===9&&score.frames===record[1]?score:null;
}

export function postStamps(id,book){
  const complete=book.best?.hits===9;
  return [complete,complete&&book.best.points>=765,Boolean(book.quick&&book.quick.frames<postTime(id))];
}
