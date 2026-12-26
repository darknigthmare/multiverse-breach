export function describe(node, fr) {
  if (node.delay) return (fr ? 'Ennemis −' : 'Foes −') + node.delay + ' ATB';
  if (node.shield && !node.atb) return (fr ? 'Prochain impact −' : 'Next hit −') + node.shield + '%';
  if (node.atb) return '+' + node.atb + ' ATB';
  if (node.heal) return '+' + node.heal + (fr ? ' % PV' : '% HP');
  if (node.reset) return fr ? 'Recharge immédiate' : 'Reset cooldowns';
  if (node.charge) return '+' + node.charge + (fr ? ' spécial' : ' special');
}
