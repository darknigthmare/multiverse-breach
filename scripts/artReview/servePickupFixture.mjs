import {createServer} from 'vite';
const server=await createServer({cacheDir:'/tmp/mb-pickup-vite-cache',optimizeDeps:{entries:['scripts/artReview/pickup-fixture.html']},server:{host:'127.0.0.1',port:0,watch:null,hmr:false}});
await server.listen();console.log(JSON.stringify({url:server.resolvedUrls.local[0]+'scripts/artReview/pickup-fixture.html'}));
