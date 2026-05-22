export interface Workshop {
  title: string;
  icon: string;
  description: string;
  materials: string;
  action: string;
}

export const workshops: Workshop[] = [
  {
    title: 'Vasinho reciclado',
    icon: '🌱',
    description:
      'Plante uma semente em um potinho reaproveitado e observe a vida crescer.',
    materials: 'Potinho limpo, algodão, terra ou feijão.',
    action: 'Vamos tentar?'
  },
  {
    title: 'Brinquedo de caixa',
    icon: '📦',
    description:
      'Transforme uma caixa de papelão em carrinho, casinha ou robô divertido.',
    materials: 'Caixa, papel usado, cola segura e lápis de cor.',
    action: 'Reutilizar também é brincar!'
  },
  {
    title: 'Lixeira colorida',
    icon: '♻️',
    description:
      'Crie pequenas lixeiras para separar papel, plástico, vidro, metal e orgânico.',
    materials: 'Caixas pequenas, etiquetas e cores diferentes.',
    action: 'Você consegue ajudar o planeta!'
  },
  {
    title: 'Escova com economia',
    icon: '💧',
    description:
      'Treine fechar a torneira enquanto escova os dentes e abra só para enxaguar.',
    materials: 'Escova, copo e atenção de superguardião.',
    action: 'Cada gotinha importa!'
  },
  {
    title: 'Exploradores da natureza',
    icon: '🔎',
    description:
      'Observe folhas, flores e insetos com cuidado, sem machucar os seres vivos.',
    materials: 'Lupa simples, caderno e ajuda de um adulto.',
    action: 'Olhar com carinho também é cuidar.'
  },
  {
    title: 'Arte que volta a sorrir',
    icon: '🎨',
    description:
      'Use papéis, tampinhas e rolinhos para criar uma obra de arte reaproveitada.',
    materials: 'Materiais limpos, tesoura sem ponta e criatividade.',
    action: 'Pequenas ações fazem grande diferença!'
  }
];
