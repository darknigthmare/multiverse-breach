// Take a snapshot before resolving the pickup. Read back the same actors on
// return, even if a defeated enemy has already left the current roster.
function read(actor, key) {
  const value = Number(actor[key]);
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function track(team) {
  return team.map(actor => ({
    actor, hp: read(actor, 'currentHp'), shield: read(actor, 'battleItemShield'),
    charge: read(actor, 'specialCharge')
  }));
}

export function battleItemReceipt(allies, targets) {
  const friends = track(allies);
  const foes = track(targets);
  const delta = (rows, field, key, direction) => Math.round(rows.reduce((total, row) =>
    total + Math.max(0, (read(row.actor, key) - row[field]) * direction), 0));

  return (pickup, lang, side) => {
    const fr = lang !== 'en';
    const name = pickup.name[lang] || pickup.name.fr || pickup.name.en;
    const prefix = side ? (fr ? 'J' : 'P') + side + ' · ' : '';
    const changes = [
      [delta(foes, 'hp', 'currentHp', -1), fr ? 'PV adverses −' : 'Enemy HP −'],
      [delta(foes, 'shield', 'battleItemShield', -1), fr ? 'Boucliers adverses −' : 'Enemy shields −'],
      [delta(friends, 'hp', 'currentHp', 1), fr ? 'PV +' : 'HP +'],
      [delta(friends, 'shield', 'battleItemShield', 1), fr ? 'Boucliers +' : 'Shields +'],
      [delta(friends, 'charge', 'specialCharge', 1), fr ? 'Charge +' : 'Charge +']
    ].filter(([value]) => value > 0).map(([value, label]) => label + value);
    return prefix + name + ' · ' + (changes.length
      ? 'Total · ' + changes.join(' · ')
      : (fr ? 'Jauges inchangées' : 'Gauges unchanged'));
  };
}
