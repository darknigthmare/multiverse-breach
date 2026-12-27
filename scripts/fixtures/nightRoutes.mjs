import { posts } from '../../src/game/swallowLetters.js';
import { deliverLetter, flightRoute, launch } from '../../src/game/swallows.js';
import { saveWire, startWire, wireRoute } from '../../src/game/copperLine.js';
import { trainFight, boarding, trainHint } from '../../src/game/nightTrain.js';

// Seed only the two preceding activities. Never seed a victory on the train.
let book={};
const events=[];
for(const post of posts){
  const paths={};
  for(const box of ['A','B']){
    book=deliverLetter(book,posts,post.id,flightRoute(post.field,launch(post.field),box));
    book=saveWire(book,post.field,box,wireRoute(post.field,startWire(post.field,box)));
    const fight=trainFight(post,box);
    paths[box]=Object.fromEntries(['C','V'].map(k=>[k,trainHint(fight,boarding(fight),k)]));
  }
  events.push({id:post.id,world:post.world,place:post.place[0],image:post.image,paths});
}
console.log(JSON.stringify({book,events}));
