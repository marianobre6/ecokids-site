import type { ReactNode } from 'react';
import { Card } from './Card';

interface GameCardProps {
  title: string;
  icon: string;
  description: string;
  children?: ReactNode;
}

export function GameCard({ title, icon, description, children }: GameCardProps) {
  return (
    <Card className="game-card">
      <span className="card-emoji" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
        {children}
      </div>
    </Card>
  );
}
