import CrossingWorkshop from './CrossingWorkshop.jsx';
import HullWorkshop from './HullWorkshop.jsx';
import UniformWorkshop from './UniformWorkshop.jsx';
import PatrolPreview from './PatrolPreview.jsx';
import WardrobeAccessories from './WardrobeAccessories.jsx';
import { readNexusGear, writeNexusGear } from '../game/wardrobeAccessories.js';
import ExpeditionWardrobe from './ExpeditionWardrobe.jsx';
import WardrobeInlays from './WardrobeInlays.jsx';
import React, { useMemo, useState } from 'react';
import { getOfficialCostumes, getOriginalCostumes, getWardrobeEffects, getWardrobeResearchTargets,
  wardrobeInlays, wardrobeInsignia, fieldVariantFor, ownedFieldVariant, wardrobeActorKey, resolveWardrobeEffect, wardrobeSelectionStatus, isSafeWardrobeReference } from '../game/wardrobe.js';
import { filterWardrobeEntries } from '../game/wardrobeProduction.js';
import { getWardrobeOwnership, getWardrobeBoosterRoutes } from '../game/wardrobeBoosterRewards.js';
import { getDisciplineCostumes, resolveDisciplineCostume, DISCIPLINE_PROVENANCE_LABELS, DISCIPLINE_CATEGORY_LABELS } from '../game/disciplineSprites.js';
import { nexusOutfitsFor, resolveNexusOutfit } from '../game/nexusEditions.js';
import { EditionPreview } from './NexusPanels.jsx';
import FieldVariantPreview from './FieldVariantPreview.jsx';
import FieldOutfitPreview from './FieldOutfitPreview.jsx';
import './CharacterWardrobe.css';

export function WardrobeContents({actor,lang='fr',selectedId:selection=null,onSelect:commit,readOnly=false,inventory=[]}) {
  const gear=readNexusGear(actor,selection);
  const selectedId=gear.outfit;
  const onSelect=commit && (outfit=>commit(writeNexusGear(actor,{...gear,outfit})));
  const l=lang==='fr'?'fr':'en',fr=l==='fr';
  const baseOutfits=useMemo(()=>[...nexusOutfitsFor(actor), ...getDisciplineCostumes(actor)].filter(Boolean),[actor]);
  const [preview,setPreview]=useState(null);
  const [section,setSection]=useState(baseOutfits.length?'produced':'official');
  const [query,setQuery]=useState('');
  const key=wardrobeActorKey(actor);
  const official=useMemo(()=>getOfficialCostumes(actor),[actor]);
  const originals=useMemo(()=>getOriginalCostumes(actor).map(item => {
    const variant = !readOnly && fieldVariantFor(actor, item.id);
    if (!variant) return item;
    return { ...item, variant, equippable: !!ownedFieldVariant(actor, item.id, inventory),
      nature: 'field-variant', production: null, identityRule: null };
  }),[actor, inventory, readOnly]);
  const trims = new Map(!readOnly ? wardrobeInlays(actor,inventory).filter(item=>item.right).map(item=>[item.right,item]) : []);
  if(!readOnly)for(const item of wardrobeInsignia(actor,inventory,[...official,...originals]))trims.set(item.right,item);
  const produced = [...baseOutfits, ...originals.filter(item => item.variant && item.equippable)];
  const effects=useMemo(()=>getWardrobeEffects(actor),[actor]);
  const research=useMemo(()=>getWardrobeResearchTargets(actor),[actor]);
  if(!key)return null;
  const groups={produced,official,original:originals,effects};
  const visible=filterWardrobeEntries(groups[section],query);
  const selected=wardrobeSelectionStatus(actor,selectedId,inventory);
  const routes=getWardrobeBoosterRoutes(actor);
  return <div className="character-wardrobe__body">
    {!readOnly && onSelect && <CrossingWorkshop key={'cross-'+key} actor={actor} selectedId={selectedId} onSelect={onSelect} lang={l}/>}
    {!readOnly && onSelect && <HullWorkshop key={'hull-'+key} actor={actor} selectedId={selectedId} onSelect={onSelect} lang={l}/>}
    {!readOnly && onSelect && <UniformWorkshop key={'tailor-'+key} actor={actor} selectedId={selectedId} onSelect={onSelect} lang={l}/>}
    {!readOnly && onSelect && <ExpeditionWardrobe key={key} actor={actor} selectedId={selectedId} onSelect={onSelect} lang={l}/>}
    {!readOnly && commit && <WardrobeAccessories key={'gear-'+key} actor={actor} lang={l} inventory={inventory}
      gear={gear} commit={commit} />}
    {!readOnly && onSelect && <WardrobeInlays actor={actor} selectedId={selectedId} inventory={inventory} onSelect={onSelect} lang={l}/>}
    <p className="character-wardrobe__notice">{produced.some(item => item.patrol)
      ? (fr ? 'Quatre tenues sont incluses, dont une création croisée et une tenue des Messagers de minuit. Chacune propose huit mouvements. Choisissez une pose ou équipez la tenue pour la voir en jeu. Vos capacités restent identiques.'
            : 'Four outfits are included, each with eight motions. One visits another world and one belongs to the Midnight Couriers. Choose a pose or equip it to see it in play. All abilities are preserved.')
      : produced[0]?.collection==='field'
      ? (fr ? 'Cette tenue de terrain est incluse avec le personnage. Elle utilise un sprite fixe et conserve toutes ses capacités. Les droits obtenus dans les boosters restent disponibles pour les autres créations.'
            : 'This field outfit comes with the character. It uses a static sprite and preserves all abilities. Booster entitlements for other designs stay in your wardrobe.')
      : produced[0]?.scene
      ? (fr ? 'Ces créations du Nexus comprennent une illustration et un sprite fixe. Équiper une tenue conserve toutes les capacités du personnage.'
            : 'These Nexus designs include an illustration and a static sprite. Equipping one preserves all character abilities.')
      : produced.length
      ? (fr
        ? 'Les tenues livrées utilisent des sprites statiques en pied. Leur provenance distingue les références des adaptations. Les tenues et effets disponibles sont équipables, sans changement de statistiques ; les concepts restent à produire.'
        : 'Delivered outfits use static full-body sprites. Their provenance distinguishes references from adaptations. Available outfits and effects can be equipped without statistic changes; concepts still need artwork.')
      : (fr
        ? 'Les modèles ajustés sont disponibles dans l’atelier. Les concepts ci-dessous attendent leurs graphismes. Les droits débloqués restent dans le vestiaire. Les effets au sol sont déjà disponibles.'
        : 'Fitted pieces are available in the workshop. The concepts below still need artwork. Unlocked rights stay in the wardrobe. Ground effects are available now.')}</p>
    <div className="character-wardrobe__sections" role="group" aria-label={fr?'Catégories du vestiaire':'Wardrobe categories'}>
      {[...(produced.length?[[ 'produced',fr?'Tenues disponibles':'Available outfits',produced.length ]]:[]),[ 'official',fr?'Officiels':'Official',official.length ],['original',fr?'Créations Nexus':'Nexus concepts',originals.length],['effects',fr?'Effets disponibles':'Available effects',effects.length]].map(([id,label,count])=>
        <button type="button" key={id} aria-pressed={section===id} onClick={()=>{setSection(id);setQuery('');}}>{label} <span>{count}</span></button>)}
    </div>
    <label style={{display:'block',marginBottom:12}}>{fr?'Rechercher une tenue ou une époque':'Search an outfit or era'}
      <input type="search" value={query} maxLength={200} onChange={e=>setQuery(e.target.value)}
        style={{display:'block',width:'100%',boxSizing:'border-box',minHeight:44,font:'inherit',marginTop:5}}
        placeholder={fr?'Nom, collection, jeu…':'Name, collection, game…'}/>
    </label>
    {section==='official' && !official.length && <p role="status">{fr
      ? 'Aucun costume officiel documenté dans cette vague pour cette identité. Recherche encore à faire : cela ne veut pas dire qu’il n’en existe pas.'
      : 'No official outfit documented for this exact identity in this wave. Research remains open; this does not mean none exist.'}</p>}
    {!!groups[section].length && !visible.length && <p role="status">{fr?'Aucun résultat pour ce filtre.':'No result for this filter.'}</p>}
    <div className="character-wardrobe__cards">
      {visible.map(item=><article className={'character-wardrobe__card' + (item.scene || item.collection==='field' ? ' nexus-costume' : '')} key={item.id}>
        <h5>{item.name[l]}</h5>
        {item.variant && <FieldVariantPreview variant={item.variant} lang={l} />}
        {item.patrol?.night && <p className="crossing-host">{fr?'Messagers de minuit':'Midnight Couriers'} · {item.material[l]}</p>}
        {item.host && <p className="crossing-host">{fr?'Traversée':'Crossing'} · {item.host}</p>}
        {(item.scene || item.collection==='field') ? <PatrolPreview actor={actor} item={item} fr={fr}>
          {item.scene ? <div className="nexus-costume-art">
            <img src={item.scene} alt="" loading="lazy" />
            <img src={item.src} alt={item.name[l]} loading="lazy" />
          </div> : item.fieldPose ? <FieldOutfitPreview item={item} lang={lang} /> :
            <img className="character-wardrobe__sprite" src={item.src} alt={item.name[l]} loading="lazy" />}
        </PatrolPreview> : item.nature==='generated-static-costume' &&
          <img className="character-wardrobe__sprite" src={item.src} alt={item.name[l]} loading="lazy" />}
        {item.story && <p>{item.story[l]}</p>}
        {item.scene && <button type="button" onClick={()=>setPreview(item)}>
          {fr?'Voir l’illustration':'View illustration'}
        </button>}
        {!['procedural-effect','generated-static-costume','animated-courier'].includes(item.nature) && <div className="character-wardrobe__ownership">
          <strong>{item.variant
            ? (item.equippable ? (fr ? 'Version de terrain débloquée' : 'Field version unlocked')
              : (fr ? 'Version de terrain à débloquer' : 'Unlock this field version'))
            : trims.get(item.id)?.key==='badge'
            ? (trims.get(item.id).unlocked ? (fr?'Insigne A.R.C.A. disponible à l’atelier':'A.R.C.A. badge available at the workshop')
              : (fr?'Insigne A.R.C.A. à débloquer':'A.R.C.A. badge locked'))
            : trims.has(item.id)
            ? (trims.get(item.id).unlocked ? (fr?'Finition disponible à l’atelier':'Trim available at the workshop')
              : (fr?'Finition de l’atelier à débloquer':'Workshop trim locked'))
            : getWardrobeOwnership(item,inventory)==='UNLOCKED_ARTWORK_PENDING'
            ? (fr?'Droit débloqué — graphismes à produire':'Entitlement unlocked — artwork pending')
            : (fr?'À débloquer dans les boosters correspondants':'Unlock in the matching boosters')}</strong>
          <p>{fr?'Trame du porteur':'Wearer’s universe'} : {actor.universe}.
            {' '}{fr?'Obtenu comme bonus gratuit, en plus des cinq cartes. Ne débloque pas le personnage.':'Granted as a free bonus in addition to the five cards. Does not unlock the character.'}</p>
          <details><summary>{fr?'Boosters compatibles':'Compatible boosters'}</summary><ul>{routes.map(id=><li key={id}>{id}</li>)}</ul></details>
        </div>}
        <span className="character-wardrobe__badge">{item.variant
          ? (fr ? 'Booster · Variante de terrain sur sprite fixe' : 'Booster · Static field variant')
          : item.scene || item.collection==='field'
          ? (fr?'Création Nexus · 8 mouvements':'Nexus design · 8 motions')
          : item.nature==='generated-static-costume'
          ? `${DISCIPLINE_PROVENANCE_LABELS[item.provenance][l]} · ${item.category==='swimwear'
            ? (item.revision>=6 ? (fr?'Maillot de bain':'Swimming costume')
              : (fr?'Tenue aquatique antérieure':'Earlier aquatic outfit'))
            : DISCIPLINE_CATEGORY_LABELS[item.category][l]}`
          : item.nature==='procedural-effect'
          ? (fr?'Effet procédural, pas un costume':'Procedural effect, not an outfit')
          : item.origin==='OFFICIAL' ? (fr?'Source officielle — graphismes à produire':'Official source — artwork pending')
          : (fr?'Concept original — graphismes à produire':'Original concept — artwork pending')}</span>
        {item.sourceWork && <p>{item.sourceWork}</p>}
        {item.nature==='official-palette' && <p>{fr?'Variante officielle de couleurs, pas une nouvelle tenue.':'Official color variant, not a new outfit.'}</p>}
        {item.nature==='official-hairstyle' && <p>{fr?'Coiffure uniquement, pas une tenue complète.':'Hairstyle only, not a full outfit.'}</p>}
        {item.nature==='official-model' && <p>{fr?'Modèle alternatif officiel : le porteur et ses capacités restent inchangés.':'Official alternate model: the wearer and abilities remain unchanged.'}</p>}
        {item.nature==='official-accessory' && <p>{fr?'Accessoire uniquement.':'Accessory only.'}</p>}
        {item.brief && !item.variant && <p>{item.brief[l]}</p>}
        {item.visualSpec && <p>{item.visualSpec[l]}</p>}
        {item.identityRule && <p className="character-wardrobe__muted">{item.identityRule[l]}</p>}
        {item.origin==='OFFICIAL' && <>
          {isSafeWardrobeReference(item.sourceUrl) && <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{fr?'Consulter la source officielle':'Open the official source'}</a>}
          <p className="character-wardrobe__muted">{fr?item.note:(item.noteEn || 'Source confirms existence; incarnation compatibility, turnaround, sprite sheet and animation review remain pending.')}</p>
        </>}
        {item.production && <details className="character-wardrobe__contract"><summary>{fr?'Fabrication et critères de réception':'Production and acceptance criteria'}</summary>
          <p>{item.production.focus[l]}</p>
          <ol>{item.production.tasks.map(t=><li key={t.key}>{t.name[l]} — {fr?'à faire':'to do'}</li>)}</ol>
          <p>{item.production.acceptance[l]}</p>
          <p>{item.production.proofRule[l]}</p>
          <dl>{item.production.fidelityCriteria.map(c=><React.Fragment key={c.key}><dt>{c.name[l]}</dt><dd>{c.max} {fr?'points — non noté':'points — not scored'}</dd></React.Fragment>)}</dl>
        </details>}
        {item.equippable && !readOnly && onSelect
          ? <button type="button" aria-pressed={selectedId===item.id} onClick={()=>{
              if(item.collection==='field' && selectedId===item.id){ onSelect(null); return; }
              if(ownedFieldVariant(actor,item.id,inventory) || resolveWardrobeEffect(actor,item.id) || resolveNexusOutfit(actor,item.id) || resolveDisciplineCostume(actor,item.id))onSelect(item.id);
            }}>{selectedId===item.id?(item.collection==='field'?(fr?'Retirer la tenue':'Remove outfit'):(fr?'Équipé':'Equipped'))
              : item.variant || item.collection==='field' || item.nature==='generated-static-costume'?(fr?'Équiper la tenue':'Equip outfit'):(fr?'Équiper l’effet':'Equip effect')}</button>
          : <span className="character-wardrobe__muted">{item.equippable
              ? (fr?'Consultation uniquement — pas de sélection de skin ennemi':'Read only — no enemy skin selection')
              : item.variant ? (fr ? 'Trouve son droit dans un booster.' : 'Find its entitlement in a booster.')
              : trims.has(item.id)?(fr?'Tenue complète en attente. La finition se porte séparément.':'Full outfit pending. The trim is worn separately.')
              : (fr?'Non équipable : aucune planche dédiée livrée':'Not equippable: no dedicated sheet delivered')}</span>}
      </article>)}
    </div>
    {preview && <EditionPreview item={preview} lang={l} onClose={()=>setPreview(null)} />}
    {!!research.length && <details className="character-wardrobe__contract"><summary>{fr?'Pistes non confirmées et conflits de sources':'Unconfirmed research and source conflicts'}</summary>
      {research.map(row=><div key={row.entryId}><p>{row.question[l]}</p>
        {isSafeWardrobeReference(row.sourceUrl) && <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">{fr?'Examiner cette source':'Examine this source'}</a>}
        <p>{fr?'Cette piste n’ajoute pas un costume officiel confirmé.':'This research target does not add a confirmed official outfit.'}</p></div>)}
    </details>}
    {section==='original' && <details className="character-wardrobe__contract"><summary>{fr?'Identité et réception artistique':'Identity and artwork acceptance'}</summary>
      <p>{actor.incarnation || (fr?'Incarnation à préciser avant production.':'Lock the incarnation before production.')}</p>
      <p>{actor.visualAnchor || (fr?'Référence multi-vues à fournir ; aucune morphologie humaine présumée.':'Supply a turnaround reference; humanoid anatomy is not assumed.')}</p>
    </details>}
    {!readOnly && onSelect && <div className="character-wardrobe__footer">
      <button type="button" onClick={()=>commit(null)}>{fr?'Revenir à l’apparence d’origine':'Restore origin appearance'}</button>
      <p>{fr?'Les scènes à incarnation verrouillée gardent l’apparence d’origine, quelle que soit la palette, la tenue ou l’effet choisi.':'Incarnation-locked scenes keep the original look regardless of the selected palette, outfit or effect.'}</p>
      {selected==='ASSET_PENDING' && fieldVariantFor(actor, selectedId)
        ? <p role="status">{fr ? 'Le droit de cette variante manque dans l’inventaire. La tenue d’origine reste active.' : 'This field version is missing from inventory. The original outfit is active.'}</p>
        : selected==='ASSET_PENDING' && <p role="status">{fr?'La sélection sauvegardée attend ses graphismes : l’apparence d’origine est utilisée.':'Saved selection needs artwork: origin appearance is used.'}</p>}
    </div>}
  </div>;
}

export default function CharacterWardrobe(props) {
  const [open,setOpen]=useState(false);
  const fr=props.lang!=='en';
  return <details className="character-wardrobe" onToggle={event=>{
    if(event.target===event.currentTarget)setOpen(event.currentTarget.open);
  }}>
    <summary>{fr?'Vestiaire : costumes et créations Nexus':'Wardrobe: outfits and Nexus concepts'}</summary>
    {open && <WardrobeContents key={wardrobeActorKey(props.actor)} {...props}/>}
  </details>;
}
