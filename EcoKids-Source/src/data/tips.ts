export interface SustainabilityTip {
  title: string;
  icon: string;
  description: string;
  challenge: string;
}

export const sustainabilityTips: SustainabilityTip[] = [
  {
    title: 'Separe o lixo',
    icon: '♻️',
    description:
      'Coloque cada material na lixeira certa para ajudar a reciclagem.',
    challenge: 'Hoje, ajude a separar um papel limpo.'
  },
  {
    title: 'Economize água',
    icon: '💧',
    description:
      'Feche a torneira quando não estiver usando. A água é preciosa.',
    challenge: 'Hoje, feche a torneira ao escovar os dentes.'
  },
  {
    title: 'Apague a luz',
    icon: '☀️',
    description:
      'Ao sair do quarto, apague a luz se ninguém estiver usando.',
    challenge: 'Hoje, tente apagar a luz ao sair do quarto.'
  },
  {
    title: 'Reutilize materiais',
    icon: '📦',
    description:
      'Caixas, potes e papéis podem virar brinquedos, arte ou organização.',
    challenge: 'Hoje, transforme uma embalagem limpa em algo útil.'
  },
  {
    title: 'Cuide das plantas',
    icon: '🌿',
    description:
      'Plantas precisam de água, luz e cuidado gentil para crescer bem.',
    challenge: 'Hoje, observe uma planta e veja se ela precisa de água.'
  },
  {
    title: 'Evite desperdício',
    icon: '🍌',
    description:
      'Pegue só a comida que pretende comer e guarde o que puder ser usado depois.',
    challenge: 'Hoje, escolha uma porção pequena e repita se quiser.'
  },
  {
    title: 'Use os dois lados',
    icon: '📝',
    description:
      'Antes de pegar outra folha, veja se o verso ainda pode ser usado.',
    challenge: 'Hoje, desenhe no verso de um papel usado.'
  },
  {
    title: 'Respeite a natureza',
    icon: '🐝',
    description:
      'Animais, parques e praias ficam felizes quando cuidamos deles com respeito.',
    challenge: 'Hoje, recolha um lixo pequeno com ajuda de um adulto.'
  }
];

export const dailyChallenges = sustainabilityTips.map((tip) => tip.challenge);
