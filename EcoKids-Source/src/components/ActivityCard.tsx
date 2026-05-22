import type { Workshop } from '../data/workshops';
import { Card } from './Card';

interface ActivityCardProps {
  workshop: Workshop;
}

export function ActivityCard({ workshop }: ActivityCardProps) {
  return (
    <Card className="activity-card">
      <span className="card-emoji" aria-hidden="true">
        {workshop.icon}
      </span>
      <h2>{workshop.title}</h2>
      <p>{workshop.description}</p>
      <p className="small-label">Materiais: {workshop.materials}</p>
      <strong>{workshop.action}</strong>
    </Card>
  );
}
