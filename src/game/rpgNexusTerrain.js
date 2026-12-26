// Coordinates are fractions of the same canvas as the formation. The index
// shown on a plinth is the one used on the corresponding targeting button.
const sites = {
  first_lock: {
    panorama: '/images/campaign-oc/chapter-01-atrium-v1.png',
    id: 8801, title: ['Balises du nom', 'Name beacons'],
    hint: ['Rallume une balise avec ton action. Chaque balise sert une fois.', 'Light one beacon with your action. Each works once.'],
    nodes: [
      { x: .355, y: .799, label: ['Ancre', 'Anchor'], atb: 25 },
      { x: .495, y: .625, label: ['Mirelle', 'Mirelle'], reset: true },
      { x: .635, y: .799, label: ['Bastion', 'Bastion'], charge: 30 }
    ]
  },
  deep_archive: {
    panorama: '/images/campaign-oc/chapter-03-black-ledger-v1.png',
    id: 8804, title: ['Registre des absents', 'Ledger of the absent'], limit: 3,
    hint: ['Trois preuves sur quatre. Le registre accélère les ennemis à chaque extraction.',
      'Take three of four records. Each extraction speeds up the enemy.'],
    nodes: [
      { x: .386, y: .644, label: ['Identités', 'Names'], charge: 40 },
      { x: .406, y: .827, label: ['Départs', 'Departures'], atb: 40 },
      { x: .565, y: .644, label: ['Soins', 'Relief'], heal: 24 },
      { x: .585, y: .827, label: ['Décrets', 'Decrees'], reset: true }
    ]
  },
  route_x: {
    panorama: '/images/campaign-oc/chapter-06-route-x-v1.png',
    id: 8807, title: ['Témoins de la Route X', 'Route X witnesses'],
    hint: ['Après ton action, tiens la borne 1,5 s. Si tu la quittes, le signal se perd.',
      'After acting, hold the marker for 1.5 s. Leave and the signal is lost.'],
    nodes: [
      { x: .345, y: .655, label: ['Quai', 'Pier'], atb: 28 },
      { x: .455, y: .825, label: ['École', 'School'], heal: 16 },
      { x: .537, y: .655, label: ['Marché', 'Market'], charge: 30 },
      { x: .635, y: .825, label: ['Gare', 'Station'], reset: true }
    ]
  },
  veyr_observatory: {
    panorama: '/images/campaign-oc/chapter-07-veyr-observatory-v1.png',
    id: 8809, title: ['Issues de Veyr', 'Veyr exits'],
    hint: ['Sélectionne une issue pour révéler le coût du prochain impact. La plus sûre brille en or.',
      'Choose an exit to reveal the cost of shielding the next hit. Gold marks the safest route.'],
    nodes: [
      { x: .365, y: .665, label: ['Détour', 'Detour'], shield: 40, atb: 20,
        cost: ['Le convoi attend.', 'The convoy waits.'] },
      { x: .5, y: .825, label: ['Express', 'Express'], shield: 80, pressure: 30,
        cost: ['Les quais sont isolés.', 'The docks are cut off.'] },
      { x: .635, y: .665, label: ['Navette', 'Shuttle'], shield: 60, pressure: 10,
        cost: ['Le dernier départ est annulé.', 'The last departure is cancelled.'] }
    ]
  }
};

export function nexusSite(stage) {
  if (stage?.mode !== 'RPG' || stage.universe !== 'Nexus de Convergence' || stage.customBattle
    || stage.forceBaseArena || stage.dlcSuppressedArena || !Object.hasOwn(sites, stage.chapterId)) return null;
  const site = sites[stage.chapterId];
  return Number(stage.id) === site.id ? site : null;
}

const HOLD_TICKS = 90;

function teamBonus(engine, node, recipients = engine.heroes) {
  for (const member of recipients) {
    if (member.currentHp <= 0) continue;
    if (node.atb) member.atb = Math.min(100, member.atb + node.atb);
    if (node.reset) member.cooldown = 0;
    if (node.charge) member.specialCharge = Math.min(100, member.specialCharge + node.charge);
    if (node.heal) engine.applyHealing(member, member.maxHp * node.heal / 100);
  }
}

export class RpgNexusTerrain {
  constructor(site) {
    this.site = site;
    this.claimed = new Set();
    this.holds = new Map();
    this.shield = 0;
    this.next = null;
    this.linked = false;
    this.limit = site.limit ?? site.nodes.length;
  }

  choiceAllowed(targeting) {
    return targeting?.side === 'player' && ['simple', 'secondary'].includes(targeting.abilityType);
  }

  available(index) {
    return Number.isInteger(index) && !!this.site.nodes[index] && this.claimed.size < this.limit
      && !this.claimed.has(index) && !this.holds.has(index) && !this.shield;
  }

  select(engine, index) {
    const order = engine.targeting;
    if (engine.disposed || engine.gameOver || engine.paused || !this.choiceAllowed(order)) return false;
    if (index === null || (index !== undefined && order.terrainIndex === index)) {
      delete order.terrainIndex;
      return true;
    }
    if (!this.available(index)) return false;
    order.terrainIndex = index;
    return true;
  }

  pressure(node) {
    return this.site.id === 8804 ? (this.claimed.size + 1) * 10 : node.pressure || 0;
  }

  echoes(engine) {
    return this.site.id === 8801 ? engine.enemies.filter(enemy =>
      enemy.currentHp > 0 && enemy.name === 'Echo Sans-Auteur') : [];
  }

  preview(order, engine) {
    if (!this.choiceAllowed(order)) return null;
    const index = order.terrainIndex;
    const safest = Math.max(...this.site.nodes.map((node, k) => this.available(k) ? node.shield || 0 : 0));
    return {
      title: this.site.title, hint: this.site.hint, siteId: this.site.id, index,
      alert: engine.suture?.remaining ? engine.suture.target : null,
      echo: this.echoes(engine).length > 0,
      link: this.site.link, next: this.next, linked: this.linked,
      count: this.claimed.size, limit: this.limit, shield: this.shield,
      nodes: this.site.nodes.map((node, i) => ({
        ...node, pressure: this.pressure(node), claimed: this.claimed.has(i),
        owner: this.holds.get(i)?.actor.name, available: this.available(i),
        safest: !!safest && node.shield === safest
      }))
    };
  }

  // Only called after a valid order has started. A melee approach retains its
  // exact contact position. The marker becomes the actor's return position.
  commit(engine, actor, index) {
    const node = this.site.nodes[index];
    if (this.site.id === 8807) {
      this.release(actor);
      const x = Math.round(node.x * engine.width), y = Math.round(node.y * engine.height);
      this.holds.set(index, { actor, homeX: actor.homeX, homeY: actor.homeY, x, y, ticks: 0 });
      actor.homeX = x;
      actor.homeY = y;
      return;
    }
    if (this.site.link) {
      this.linked = index === this.next;
      this.next = this.claimed.size ? null : node.next;
    }
    const extra = this.linked && this.site.link;
    const pressure = this.pressure(node) - (node.delay || 0) - (extra?.delay || 0);
    if (pressure) for (const enemy of engine.enemies) {
      if (enemy.currentHp > 0 && !enemy.actionPending) enemy.atb = Math.max(0, Math.min(100, enemy.atb + pressure));
    }
    this.shield = node.shield || extra?.shield || 0;
    if (extra) {
      teamBonus(engine, extra);
      engine.playSfx('shield');
    }
    this.claimed.add(index);
    teamBonus(engine, node);
    teamBonus(engine, node, this.echoes(engine));
  }

  absorb(amount) {
    if (!(amount > 0 && this.shield)) return amount;
    const damage = Math.round(amount * (100 - this.shield) / 100);
    this.shield = 0;
    return damage;
  }

  release(actor) {
    for (const [index, hold] of this.holds) {
      if (hold.actor !== actor) continue;
      actor.homeX = hold.homeX;
      actor.homeY = hold.homeY;
      this.holds.delete(index);
      if (actor.x === hold.x && actor.y === hold.y) {
        actor.x = actor.homeX;
        actor.y = actor.homeY;
      }
    }
  }

  tick(engine) {
    for (const [index, hold] of this.holds) {
      const actor = hold.actor;
      if (!engine.heroes.includes(actor) || actor.currentHp <= 0) {
        this.release(actor);
        continue;
      }
      if (actor.actionPending && !hold.ticks) continue;
      if (actor.x !== hold.x || actor.y !== hold.y) {
        this.release(actor);
        continue;
      }
      if (++hold.ticks < HOLD_TICKS) continue;
      this.claimed.add(index);
      this.release(actor);
      teamBonus(engine, this.site.nodes[index]);
      engine.playSfx('shield');
    }
  }

  draw(ctx, engine) {
    const { width, height } = engine;
    const size = Math.max(10, Math.min(width * .024, height * .052));
    const selected = engine.targeting?.terrainIndex;
    const nodes = this.site.nodes;
    const safest = this.site.id === 8809 && Math.max(...nodes.map((node, k) => this.available(k) ? node.shield : 0));
    const route = this.site.id === 8804 ? [0, 1, 3, 2, 0] : nodes.map((_, i) => i);
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.beginPath();
    route.forEach((index, i) => {
      const { x, y } = nodes[index];
      if (i) ctx.lineTo(x * width, y * height);
      else ctx.moveTo(x * width, y * height);
    });
    ctx.strokeStyle = '#050c16';
    ctx.lineWidth = size * .52;
    ctx.stroke();
    ctx.strokeStyle = this.site.color || '#80d7ef';
    ctx.lineWidth = size * .10;
    ctx.stroke();
    const next = this.next ?? (this.claimed.size === 0 ? nodes[selected]?.next : null);
    if (this.site.link && next != null) {
      const from = nodes[this.claimed.size ? this.claimed.values().next().value : selected];
      const to = nodes[next];
      const dx = (to.x - from.x) * width, dy = (to.y - from.y) * height;
      const len = Math.hypot(dx, dy) || 1;
      const x = from.x * width + dx * .54, y = from.y * height + dy * .54;
      ctx.fillStyle = '#ffdb71';
      ctx.beginPath();
      ctx.moveTo(x + dx * size / len, y + dy * size / len);
      ctx.lineTo(x - dy * size / len * .55, y + dx * size / len * .55);
      ctx.lineTo(x + dy * size / len * .55, y - dx * size / len * .55);
      ctx.closePath();
      ctx.fill();
    }
    nodes.forEach((node, i) => {
      const hold = this.holds.get(i);
      const done = this.claimed.has(i);
      const locked = !done && this.claimed.size === this.limit;
      const accent = selected === i ? '#ffffff' : done ? '#5fffc5' : engine.suture?.remaining && engine.suture.target === i ? '#ff676e' : locked ? '#805059' :
        (safest && node.shield === safest) || hold || i === next ? '#ffd15a' : this.site.color || '#8fe9ff';
      ctx.save();
      ctx.translate(node.x * width, node.y * height);
      const r = size * (selected === i ? 1.28 : 1);
      ctx.fillStyle = '#050914';
      ctx.beginPath();
      ctx.ellipse(0, r * .16, r * 1.68, r * .68, 0, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = '#132e3f';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.5, r * .55, 0, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.24, r * .36, 0, 0, 2 * Math.PI);
      ctx.fillStyle = '#050d16';
      ctx.fill();
      ctx.strokeStyle = accent + '80';
      ctx.stroke();
      if (hold) {
        ctx.beginPath();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 5;
        ctx.ellipse(0, 0, r * 1.8, r * .75, 0, -Math.PI / 2, Math.PI * (2 * hold.ticks / HOLD_TICKS - .5));
        ctx.stroke();
        ctx.restore();
        return;
      }
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent + (done || selected === i ? '80' : '32');
      ctx.beginPath();
      ctx.moveTo(-r * .78, -r * 1.15);
      ctx.lineTo(r * .78, -r * 1.15);
      ctx.lineTo(r * .31, 0);
      ctx.lineTo(-r * .31, 0);
      ctx.fill();
      ctx.beginPath();
      const sides = this.site.id === 8801 ? 6 : this.site.id === 8804 ? 4 : this.site.id === 8807 ? 8 : 0;
      if (sides) {
        for (let j = 0; j < sides; j++) {
          const angle = (j + .5) * 2 * Math.PI / sides;
          const radius = sides === 4 ? r * 1.08 : r * .94;
          ctx.lineTo(Math.cos(angle) * radius, -r * 1.25 + Math.sin(angle) * radius);
        }
        ctx.closePath();
      } else {
        ctx.arc(0, -r * 1.25, r * .84, 0, Math.PI * 2);
      }
      ctx.fillStyle = '#071421';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold ' + Math.round(r * 1.14) + 'px system-ui';
      ctx.fillText(locked ? '×' : done ? '✓' : String(i + 1), 0, -r * 1.28);
      ctx.restore();
    });
    ctx.restore();
  }
}
