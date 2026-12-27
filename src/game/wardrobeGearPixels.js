// Each design occupies a 17 x 17 cell. The stitched 5 x 5 centre is inserted
// separately. Rows use o for shell, + for brass, * for enamel and . for glass.
const frames = {
  nexus: [
    '       +++', '      +...+', '     +.ooo.+', '    +*******+', '    ooooooooo',
    '    ooooooooo', '   *ooooooooo*', '  .*ooooooooo*.', '   *ooooooooo*',
    '    ooooooooo', '    +*******+', '     o+ooo+o', '      o+*+o', '       o*o', '        .'
  ],
  cross: [
    '        .', '       +*+', '      +*.*+', '     +**o**+', '    +ooooooo+',
    '   +*ooooooo*+', '  +**ooooooo**+', ' .****ooooo****.', '  +**ooooooo**+',
    '   +*ooooooo*+', '    +ooooooo+', '     +**o**+', '      +*.*+', '       +*+', '        .'
  ],
  convergence: [
    '      +++++', '    ++     ++', '   +   ***   +', '  +  **...**  +', '  + *ooooooo* +',
    ' + *ooooooooo* +', ' + *ooooooooo* +', '.*.*ooooooooo*.*.', ' + *ooooooooo* +',
    ' + *ooooooooo* +', '  + *ooooooo* +', '  +  **...**  +', '   +   ***   +', '    ++     ++', '      +++++'
  ],
  expedition: [
    '        .', '      +***+', '    +**...**+', '  +**ooooooo**+', ' +**ooooooooo**+',
    '  +**ooooooo**+', '   +*ooooooo*+', '    +ooooooo+', '    +ooooooo+',
    '     +ooooo+', '      +***+', '       +*+', '       oo', '      +*+', '      oo', '       .'
  ],
  nocturne: [
    '     ****', '   **..*     .', '  **..*     .*.', ' **..oo      .', ' **.oooooooo',
    ' *..oooooooo', ' **.oooooooo', ' **.oooooooo', '  **.ooooooo', '  **..oooooo   *',
    '   **..ooooo  **', '    **...******', '     ***...***', '       *****'
  ],
  commando: [
    '        +', '       +*+', ' ..   +***+   ..', '  **+ooooooo+**', '  o**ooooooo**o',
    '   o*ooooooo*o', '   +*ooooooo*+', '  +**ooooooo**+', '  o*ooooooooo*o', '  o oo+ooo+oo o',
    '      +***+', '       +*+', '        .', '       +*+'
  ],
  badge: [
    '      +++++', '    ++*****++', '   +**.....**+', '  +*ooooooooo*+', '  +*ooooooooo*+',
    '  +*ooooooooo*+', '  +*ooooooooo*+', '  +*ooooooooo*+', '  +*ooooooooo*+',
    '   +**ooooo**+', '    ++*****++', '     *+++++*', '    ***   ***', '    * *   * *'
  ]
};

export function paintBeacon(ctx, item, time) {
  const colours = { o: item.cloth, '+': '#ffbd68', '*': item.thread, '.': '#f5ffff' };
  const frame = frames[item.key];
  const bob = Math.round(Math.sin(time * .048) * 2);
  ctx.translate(0, bob);
  for (let y = 0; y < frame.length; y++) {
    for (let x = 0; x < frame[y].length; x++) {
      if (frame[y][x] === ' ') continue;
      ctx.fillStyle = colours[frame[y][x]];
      ctx.fillRect(x - 8, y - 7, 1, 1);
    }
  }
  ctx.fillStyle = item.thread;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      if (item.mark[row] & (16 >> col)) ctx.fillRect(col - 2, row - 2, 1, 1);
    }
  }
  // Two falling sparks stay clear of the face at every point of the orbit.
  ctx.fillRect(-2, 11 - bob, 2, 2);
  ctx.fillRect(1, 16 - bob * 2, 1, 1);
}

export function paintWake(ctx, item, time) {
  // Leave the central foot contacts and the forward attack arc legible.
  const fronts = { nexus: 3, cross: 2, convergence: 4, expedition: 3, nocturne: 2, commando: 3, badge: 1 };
  const wave = time * .05;
  for (const sign of [-1, 1]) {
    for (let i = 0; i < fronts[item.key]; i++) {
      for (let j = -5; j <= 5; j++) {
        const radius = 45 - 5 * i;
        let x = radius - Math.round(j * j * .45);
        let y = j;
        switch (item.key) {
          case 'commando': x = radius - Math.abs(j) * 2; break;
          case 'expedition': x = radius + j - 5; y = Math.round(j * .85 + Math.sin(j * .5 + wave)); break;
          case 'cross': x += Math.round(Math.sin(j * .6 + wave) * 3); break;
          case 'nocturne': y += Math.round(Math.cos(wave + i * Math.PI) * 3); break;
          case 'convergence': if ((i + j + 6) % 4 === 0) continue; break;
          case 'badge':
            if (j % 2) continue;
            for (let col = 0; col < 5; col++) {
              if (item.mark[2 + j / 2] & (16 >> col)) {
                ctx.fillStyle = item.thread;
                ctx.fillRect(sign * (36 + col * 2), j, 2, 2);
              }
            }
            continue;
        }
        ctx.fillStyle = j === Math.round(5 * Math.sin(wave - i)) ? '#ffffff' : item.thread;
        ctx.fillRect(sign * x - 1, y - 1, 3, 2);
      }
    }
  }
}
