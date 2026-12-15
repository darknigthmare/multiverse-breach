import { getOcCampaignEnding } from './ocCampaign.js';

// The active ending changes how the city is remembered. Visiting an older
// record is read-only and never changes which districts or allies are playable.
const cityEchoes = {
  seal: {
    fr: {
      heading: 'CITÉ · VOILE SCELLÉ',
      text: 'Mirelle a laissé les sutures visibles. Au seuil du quartier, six marques brillent encore sur les rares laissez-passer du refuge. Nom, Contradiction, Cicatrice, Dette, Retour, Choix.'
    },
    en: {
      heading: 'CITY · SEALED VEIL',
      text: 'Mirelle left the stitches visible. At the district gate, six marks still glow on the refuge’s few travel permits. Name, Contradiction, Scar, Debt, Return, Choice.'
    }
  },
  converge: {
    fr: {
      heading: 'CITÉ · CONVERGENCE',
      text: 'Deux plans du quartier se superposent sur le terminal. Les rues ne coïncident plus. Nova a entouré une porte du rempart de Bastion. Les deux quartiers y ont signé leur premier accord de passage.'
    },
    en: {
      heading: 'CITY · CONVERGENCE',
      text: 'Two district maps overlap on the terminal. The streets no longer match. Nova circled a gate in Bastion’s wall where the two districts signed their first passage agreement.'
    }
  },
  break: {
    fr: {
      heading: 'CITÉ · ARCHIVE',
      text: 'Loom a coupé les fils. Les habitants sont rentrés chez eux et la Cité-Mosaïque s’est dissoute. A.R.C.A. restitue ici le quartier et les rencontres à partir des Traces conservées. Parcourir cette archive laisse les mondes séparés.'
    },
    en: {
      heading: 'CITY · ARCHIVE',
      text: 'Loom cut the threads. The residents returned home and Mosaic City dissolved. A.R.C.A. reconstructs this district and its encounters from preserved Traces. Exploring this archive leaves the worlds separate.'
    }
  },
  surrender: {
    fr: {
      heading: 'CITÉ · LIGNE CYAN',
      text: 'Le Registre du Sans-Auteur indique zéro brèche. Les pages du quartier sont blanches. À chaque consultation, une ligne cyan répète sept noms que personne ne reconnaît. Mirelle. Bastion. Nova. Marrow. Sable. Loom. Ancre.'
    },
    en: {
      heading: 'CITY · CYAN LINE',
      text: 'The Authorless ledger lists zero breaches. The district pages are blank. Each time you look, a cyan line repeats seven names nobody recognizes. Mirelle. Bastion. Nova. Marrow. Sable. Loom. Anchor.'
    }
  }
};

export function getCityEndingEchoes(progress, lang) {
  if (!progress?.finalMissionComplete || !getOcCampaignEnding(progress.endingId)) return [];
  const history = Array.isArray(progress.endingHistory) ? progress.endingHistory : [];
  const echoes = [];
  for (const id of new Set([progress.endingId, ...history])) {
    const ending = getOcCampaignEnding(id);
    const copy = ending && cityEchoes[id]?.[lang === 'en' ? 'en' : 'fr'];
    if (copy) echoes.push({ id, color: ending.colors.primary, ...copy });
  }
  return echoes;
}

export function getEndingAppearance(progress, ending, lang) {
  const seen = progress?.endingId === ending.id || progress?.endingHistory?.includes(ending.id);
  return {
    equipSkin: !seen && !progress?.completionRewardClaimed,
    title: seen ? null : ending.profileTitle[lang] || ending.profileTitle.fr
  };
}
