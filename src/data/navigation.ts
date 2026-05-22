import { Gamepad2, Home, Leaf, Sprout } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavigationItem {
  label: string;
  path: string;
  description: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Início',
    path: '/',
    description: 'Conheça o projeto Eco Kids.',
    icon: Home
  },
  {
    label: 'Oficinas',
    path: '/oficinas',
    description: 'Atividades simples para fazer com as mãos.',
    icon: Sprout
  },
  {
    label: 'Jogos Educativos',
    path: '/jogos',
    description: 'Aprenda brincando com cliques e pontos.',
    icon: Gamepad2
  },
  {
    label: 'Sustentabilidade',
    path: '/sustentabilidade',
    description: 'Hábitos pequenos para cuidar do planeta.',
    icon: Leaf
  }
];
