import test from 'node:test';
import assert from 'node:assert/strict';
import { posts } from '../src/game/swallowLetters.js';
import { deliverLetter, flightRoute, launch } from '../src/game/swallows.js';
import { saveWire, startWire, wireRoute } from '../src/game/copperLine.js';
import { trainFight, boarding, trainHint, saveTrain } from '../src/game/nightTrain.js';
import { timetable, legs, saveDawn } from '../src/game/dawnMissions.js';
import { saveSeal, wearSeal } from '../src/game/sealFight.js';
import { solution } from './fixtures/dawnRoutes.mjs';
import { solutionSeal } from './fixtures/sealRoutes.mjs';
import { windowStories } from '../src/game/windowStories.js';
import { badge,circuit,emptyTurns,festivalBook,festivals,loom,pinFestival,saveFestival,turnPiece } from '../src/game/windowFestivals.js';
import { souvenir } from '../src/game/windowKeepsakes.js';
import {
  bridgeOpen, deliveries, homeOf, roofAccess, roofHint, roofJournal, roofLimit,
  roofReplay, roofTile, saveRoof, startRoof, stepRoof, wick
} from '../src/game/windowRoutes.js';

// Use the earlier missions' public save functions to issue genuine tickets.
function ticket(game, post, slot) {
  const { field, id } = post;
  const [box, key] = slot;
  const letter = deliverLetter(game, posts, id, flightRoute(field, launch(field), box));
  const wire = saveWire(letter, field, box, wireRoute(field, startWire(field, box)));
  const fight = trainFight(post, box);
  const train = saveTrain(wire, posts, id, box, trainHint(fight, boarding(fight), key));
  const p = timetable(post, box, key);
  const dawn = legs.reduce((s, mode) => saveDawn(s, p, mode, solution(p, mode)), train);
  return saveSeal(dawn, p, 'duel', solutionSeal(p, 'duel').path);
}
function branch(game, post, slot, mode) {
  const p = timetable(post, ...slot);
  return saveSeal(game, p, mode, solutionSeal(p, mode).path);
}
const load = game => JSON.parse(JSON.stringify(game));
const original = { unrelated: { id: 123 } };
const slots = ['AC', 'AV', 'BC', 'BV'];

test('Each original stop has distinct architecture, localised names, endings and a keepsake', () => {
  assert.deepEqual(Object.keys(windowStories).sort(), posts.map(p => p.id).sort());
  const boards = new Set(), endings = new Set(), keepsakes = new Set();
  for (const post of posts) {
    const story = windowStories[post.id];
    assert.match(story.cells, /^[S123*+#.:_=]{63}$/);
    for (const tile of 'S123*+') assert.equal(story.cells.split(tile).length, 2, post.id + ' ' + tile);
    assert.deepEqual(story.stops.map(row => new Set(row).size), [3, 3]);
    for (const row of [...story.stops, story.anchor, story.relay, story.keepsake]) {
      assert.ok(row.every(text => typeof text === 'string' && text.trim()));
    }
    for (const lang of [0, 1]) {
      keepsakes.add(story.keepsake[lang]);
      for (const mode of deliveries) endings.add(story[mode][lang]);
    }
    boards.add(story.cells);
  }
  assert.deepEqual([boards.size, endings.size, keepsakes.size], [21, 84, 42]);
});

test('All 42 deliveries support normal and star wins, mid-route recovery and independent records', t => {
  let game = original;
  const regular = [], stars = [];
  for (const [index, post] of posts.entries()) {
    const slot = slots[index % slots.length];
    game = ticket(game, post, slot);
    assert.deepEqual(roofAccess(game, post), {});
    const order = index % 2 ? [...deliveries].reverse() : deliveries;
    for (const [i, mode] of order.entries()) {
      const expected = post.id + ' / ' + slot + ' / ' + mode;
      const start = startRoof(post);
      const best = roofHint(post, mode, start);
      const star = roofHint(post, mode, start, true);
      assert.ok(best && star && best.length <= star.length && star.length <= roofLimit, expected);
      assert.equal(saveRoof(game, post, mode, best), game);
      game = branch(game, post, slot, mode);
      assert.equal(roofAccess(game, post)[mode], slot);
      if (!i) assert.deepEqual(roofAccess(game, post), { [mode]: slot });
      for (const path of [best, star]) {
        const win = roofReplay(post, mode, path);
        assert.equal(win.status, 'won', expected);
        assert.deepEqual([win.lit, win.at, win.turn], [7, homeOf(post), path.length]);
        assert.equal(stepRoof(post, mode, win, 'W'), null);
        assert.equal(roofHint(post, mode, win), null);
        assert.equal(roofReplay(post, mode, path + 'W'), null);
      }
      assert.equal(roofReplay(post, mode, star).star, true);
      const half = star.slice(0, Math.floor(star.length / 2));
      const paused = load(saveRoof(game, post, mode, half));
      const draft = roofJournal(paused, post)[mode].draft;
      assert.equal(draft, half);
      const resume = roofReplay(post, mode, draft);
      const next = roofHint(post, mode, resume, true);
      assert.ok(next);
      assert.equal(draft.length + next.length, star.length);
      const finished = roofReplay(post, mode, draft + next);
      assert.equal(finished.status, 'won');
      assert.ok(finished.star);
      game = saveRoof(paused, post, mode, star);
      game = saveRoof(game, post, mode, best);
      game = saveRoof(game, post, mode, 'WW' + star);
      assert.deepEqual(roofJournal(load(game), post)[mode],
        { slot, best: best.length, star: star.length, draft: '' }, expected);
      assert.equal(roofJournal(paused, post)[mode].draft, half);
      assert.deepEqual(start, startRoof(post));
      regular.push(best.length);
      stars.push(star.length);
    }
    const jobs = roofJournal(game, post);
    assert.deepEqual(roofJournal(wearSeal(game, timetable(post, ...slot), order[0]), post), jobs);
    assert.ok(jobs.anchor.star && jobs.relay.star);
  }
  assert.deepEqual(game.unrelated, original.unrelated);
  assert.deepEqual([Object.keys(game.roofLine).length, regular.length, stars.length], [21, 42, 42]);
  t.diagnostic('Normal ' + Math.min(...regular) + '–' + Math.max(...regular) +
    ' turns, starred ' + Math.min(...stars) + '–' + Math.max(...stars));
});

test('The two routes can come from different tickets and retain their drafts through medal changes', () => {
  const post = posts[0];
  let g = original;
  for (const [slot, mode] of [['BV', 'anchor'], ['AC', 'relay']]) {
    g = branch(ticket(g, post, slot), post, slot, mode);
    g = saveRoof(g, post, mode, mode === 'relay' ? 'W' : 'WW');
  }
  assert.deepEqual(roofAccess(g, post), { anchor: 'BV', relay: 'AC' });
  assert.equal(roofJournal(g, post).anchor.draft, 'WW');
  assert.equal(roofJournal(g, post).relay.draft, 'W');
  assert.deepEqual(roofJournal(g, posts[1]), {});
  const lost = 'W'.repeat(roofLimit);
  assert.equal(roofReplay(post, 'relay', lost).status, 'lost');
  const retry = saveRoof(g, post, 'relay', lost);
  assert.equal(roofJournal(retry, post).anchor.draft, 'WW');
  assert.equal(roofJournal(retry, post).relay.draft, '');
  assert.equal(roofJournal(saveRoof(retry, post, 'anchor', ''), post).anchor.draft, '');
});

test('Unverified tickets, invalid replays and forged claims do not grant access or records', () => {
  const post = posts[0], mode = 'anchor', slot = 'AV';
  const base = ticket(original, post, slot);
  const path = roofHint(post, mode, startRoof(post), true);
  const fake = { ...base, sealLine: { [post.id]: { AV: { duel: true, anchor: path, medal: mode } } },
    roofLine: { [post.id]: { anchor: { best: true, star: path, draft: 'W' } } } };
  assert.deepEqual(roofJournal(fake, post), {});
  assert.equal(saveRoof(fake, post, mode, path), fake);
  const open = branch(base, post, slot, mode);
  for (const bad of [true, 23, {}, [], null, undefined, '?', 'W'.repeat(roofLimit + 1), path + 'L']) {
    assert.equal(roofReplay(post, mode, bad), null);
    assert.equal(saveRoof(open, post, mode, bad), open);
  }
  assert.equal(stepRoof(post, 'duel', startRoof(post), 'W'), null);
  assert.equal(roofHint(post, 'duel', startRoof(post)), null);
  assert.equal(roofReplay(post, 'duel', path), null);
  assert.equal(saveRoof(open, post, 'duel', path), open);
  const corrupt = { ...open, roofLine: { [post.id]: { anchor: { best: '?', star: 'W', draft: path } } } };
  assert.deepEqual(roofJournal(corrupt, post), { anchor: { slot, best: 0, star: 0, draft: '' } });
  assert.equal(roofJournal(saveRoof(corrupt, post, mode, path), post).anchor.star, path.length);
});

test('Bridge phase, walls, edges, collapse, fuel and ordered lamps follow the two rules', () => {
  const post = posts[0], cells = windowStories[post.id].cells;
  const start = startRoof(post);
  const at = token => ({ ...start, at: cells.indexOf(token) });
  const bridge = cells.indexOf('=');
  assert.deepEqual([bridgeOpen('anchor', 0), bridgeOpen('relay', 0)], [true, false]);
  assert.equal(roofTile(post, 'relay', start, bridge), 'x');
  assert.equal(roofTile(post, 'relay', stepRoof(post, 'relay', start, 'W'), bridge), '=');
  for (const [position, key] of [[0, 'L'], [0, 'U'], [8, 'R'], [9, 'L'], [62, 'D'], [2, 'R'], [11, 'D']]) {
    assert.equal(stepRoof(post, 'relay', { ...start, at: position }, key), null);
  }
  const fragile = at(':');
  const crossed = stepRoof(post, 'relay', fragile, 'D');
  assert.equal(roofTile(post, 'relay', crossed, fragile.at), '_');
  assert.equal(stepRoof(post, 'relay', crossed, 'U'), null);
  assert.equal(stepRoof(post, 'relay', fragile, 'W').broken, 0);
  assert.equal(stepRoof(post, 'anchor', fragile, 'D').broken, 0);
  const second = { ...start, at: 7 };
  assert.equal(stepRoof(post, 'anchor', second, 'R').lit, 2);
  assert.equal(stepRoof(post, 'relay', second, 'R').lit, 0);
  assert.equal(stepRoof(post, 'relay', { ...second, lit: 1 }, 'R').lit, 3);
  assert.equal(stepRoof(post, 'anchor', { ...start, fuel: 1 }, 'R').status, 'lost');
  assert.equal(stepRoof(post, 'relay', { ...start, fuel: 1 }, 'R').fuel, 1);
  assert.equal(stepRoof(post, 'anchor', { ...at('+'), fuel: 1 }, 'W').fuel, wick);
  const final = { ...start, at: start.at + 1, lit: 7, turn: roofLimit - 1 };
  assert.equal(stepRoof(post, 'anchor', final, 'L').status, 'won');
  assert.equal(roofHint(post, 'anchor', { ...final, lit: 0 }), null);
});

test('Each location has a separate, self-contained, downloadable keepsake',()=>{
  const icons=new Set();
  for(const post of posts){
    const xml=souvenir(post);
    assert.ok(xml.includes('<title>'+windowStories[post.id].keepsake[0]+'</title>'));
    assert.doesNotMatch(xml,/href=|<script|<image/);
    const strokes=[...xml.matchAll(/ d="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(strokes.length,2);
    icons.add(strokes[0]);
  }
  assert.equal(icons.size,21);
});

test('21 vigils require both routes, validate connections after reload and grant two independent pins',()=>{
  let state=original;
  const rewards=new Set(),nets=new Set();
  for(const post of posts){
    const board=loom(post),story=festivals[post.id];
    assert.equal(new Set(story.line).size,story.line.length);
    assert.ok(story.line.length>6);
    nets.add(story.line);
    for(const text of [story.question,...story.answers])assert.ok(text.length===2&&text.every(Boolean));
    let turns=emptyTurns;
    for(let n=0;n<60;n++){
      const {done,hint}=circuit(board,turns);
      if(done)break;
      assert.ok(hint>=0);
      turns=turnPiece(board,turns,hint);
    }
    assert.ok(circuit(board,turns).done,post.id);
    state=ticket(state,post,'AC');
    for(const mode of deliveries){
      assert.equal(saveFestival(state,post,turns,0),state);
      state=branch(state,post,'AC',mode);
      state=saveRoof(state,post,mode,roofHint(post,mode,startRoof(post)));
    }
    const partial=turnPiece(board,turns,board.findIndex(v=>v&&!v.ends));
    assert.equal(saveFestival(state,post,partial,0),state);
    assert.equal(saveFestival(state,post,'not a circuit',1),state);
    assert.equal(saveFestival(state,post,turns,-1),state);
    state=load(saveFestival(state,post,partial));
    assert.equal(festivalBook(state,post).draft,partial);
    assert.equal(pinFestival(state,post,1),state);
    for(const n of [0,1]){
      state=load(saveFestival(state,post,turns,n));
      assert.equal(festivalBook(state,post).worn,n);
      assert.equal(festivalBook(state,post).won[n],true);
      assert.equal(festivalBook(state,post).draft,emptyTurns);
      rewards.add(badge(post,n));
    }
    assert.deepEqual(festivalBook(state,post).won,[true,true]);
    state=load(pinFestival(state,post,0));
    assert.equal(festivalBook(state,post).worn,0);
    assert.equal(festivalBook(pinFestival(state,post,null),post).worn,null);
    assert.equal(festivalBook({...state,roofLine:{}},post),null);
  }
  assert.equal(nets.size,21);
  assert.equal(rewards.size,42);
});
