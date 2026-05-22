import type { SustainabilityTip } from '../data/tips';
import { Card } from './Card';

interface TipCardProps {
  tip: SustainabilityTip;
}

export function TipCard({ tip }: TipCardProps) {
  return (
    <Card className="tip-card">
      <span className="card-emoji" aria-hidden="true">
        {tip.icon}
      </span>
      <h2>{tip.title}</h2>
      <p>{tip.description}</p>
      <p className="challenge-pill">{tip.challenge}</p>
    </Card>
  );
}
