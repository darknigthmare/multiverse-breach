import React,{useEffect,useRef,useState} from 'react';
import { posts } from '../../src/game/swallowLetters.js';
import { deliverLetter,flightRoute,launch } from '../../src/game/swallows.js';
import { saveWire,startWire,wireRoute } from '../../src/game/copperLine.js';
import { trainFight,boarding,trainHint,saveTrain } from '../../src/game/nightTrain.js';
import { dawnBook,timetable } from '../../src/game/dawnMissions.js';
import DawnLine from '../../src/components/DawnLine.jsx';
import quay from '../../src/assets/quai-zero.png';

// The practice guide has no access to the profile. Reconstruct the prerequisite
// tickets using the same inputs as a normal run. Keep every new leg unplayed.
const practiceKey='mb-bible-dawn-sampler-v1';
function practiceTickets(){
  let store={};
  for(const post of posts)for(const box of ['A','B']){
    const {id,field}=post;
    store=deliverLetter(store,posts,id,flightRoute(field,launch(field),box));
    store=saveWire(store,field,box,wireRoute(field,startWire(field,box)));
    const fight=trainFight(post,box);
    for(const choice of ['C','V']){
      store=saveTrain(store,posts,id,box,trainHint(fight,boarding(fight),choice));
    }
  }
  try{store.dawnLine=JSON.parse(localStorage.getItem(practiceKey))||{};}catch{/* private browser */}
  return store;
}

export default function SampleDawn({en}){
  const [book,update]=useState(practiceTickets);
  const [post,pick]=useState(posts[0]);
  const [ticket,board]=useState('');
  const i=Number(en),t=(fr,english)=>en?english:fr;
  const dialog=useRef(null);
  useEffect(()=>{
    try{localStorage.setItem(practiceKey,JSON.stringify(book.dawnLine));}catch{/* memory only */}
  },[book]);
  useEffect(()=>{
    if(!ticket)return;
    const modal=dialog.current;
    modal.showModal();
    return ()=>modal.close();
  },[ticket]);
  return <section className="po-window" style={{padding:18,borderRadius:12,marginTop:16}}>
    <small>{t('Essai séparé du courrier','Separate practice save')}</small>
    <h2>{t('Les aiguillages de l’aube','The dawn switches')}</h2>
    <p>{t('Choisis ton quai et l’un des quatre billets déjà poinçonnés. Termine les épreuves dans l’ordre. Le courrier et ta partie restent intacts.',
      'Choose a platform and one of four punched tickets. Complete the legs in sequence. Your mail and main save stay untouched.')}</p>
    <select aria-label={t('Destination','Destination')} value={post.id} onChange={e=>pick(posts.find(p=>p.id===e.target.value))}>
      {posts.map(p=><option key={p.id} value={p.id}>{p.place[i]} · {p.world}</option>)}
    </select>
    <div style={{display:'grid',gap:10,marginTop:14}}>
      {['AC','AV','BC','BV'].map(slot=>{
        const plan=timetable(post,...slot);
        const count=dawnBook(book,plan).wins.length;
        return <button key={slot} data-sample={slot} onClick={()=>board(slot)}>
          {slot} · {plan.publicRun?t('Registre','Register'):t('Remise privée','Private delivery')} · {plan.bell?t('Cloche','Bell'):t('Voile','Veil')} · {count}/4 →
        </button>;
      })}
      <a href={en?'courrier.html?lang=en':'courrier.html'}>{t('Ouvrir la campagne depuis le début','Start from the post office')}</a>
    </div>
    {ticket&&<dialog className="po-modal" ref={dialog} onCancel={e=>e.preventDefault()} aria-label={post.place[i]}>
      <DawnLine post={post} box={ticket[0]} choice={ticket[1]} i={i}
        img={post.image?'../../public/'+post.image:quay} progress={book} update={update} close={()=>board('')}/>
    </dialog>}
  </section>;
}
