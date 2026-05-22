export type BinId = 'papel' | 'plastico' | 'organico' | 'vidro' | 'metal';

export interface RecycleBin {
  id: BinId;
  label: string;
  icon: string;
  helper: string;
}

export interface WasteItem {
  id: string;
  label: string;
  icon: string;
  binId: BinId;
}

export const recycleBins: RecycleBin[] = [
  {
    id: 'papel',
    label: 'Papel',
    icon: '📄',
    helper: 'Folhas, caixas e papéis limpos.'
  },
  {
    id: 'plastico',
    label: 'Plástico',
    icon: '🥤',
    helper: 'Garrafas e embalagens plásticas.'
  },
  {
    id: 'organico',
    label: 'Orgânico',
    icon: '🍌',
    helper: 'Restos de comida e cascas.'
  },
  {
    id: 'vidro',
    label: 'Vidro',
    icon: '🍾',
    helper: 'Potes e garrafas de vidro.'
  },
  {
    id: 'metal',
    label: 'Metal',
    icon: '🥫',
    helper: 'Latas e objetos de metal.'
  }
];

export const wasteItems: WasteItem[] = [
  {
    id: 'papel-amassado',
    label: 'Papel amassado',
    icon: '📄',
    binId: 'papel'
  },
  {
    id: 'casca-banana',
    label: 'Casca de banana',
    icon: '🍌',
    binId: 'organico'
  },
  {
    id: 'garrafa-plastica',
    label: 'Garrafa plástica',
    icon: '🧴',
    binId: 'plastico'
  },
  {
    id: 'garrafa-vidro',
    label: 'Garrafa de vidro',
    icon: '🍾',
    binId: 'vidro'
  },
  {
    id: 'lata-metal',
    label: 'Lata de metal',
    icon: '🥫',
    binId: 'metal'
  }
];
