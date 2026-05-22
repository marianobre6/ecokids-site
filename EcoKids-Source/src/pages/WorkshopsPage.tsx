import { Paintbrush, Sprout } from 'lucide-react';
import { ActivityCard } from '../components/ActivityCard';
import { PageLayout } from '../components/PageLayout';
import { workshops } from '../data/workshops';

const workshopsSpeechText = [
  'Nas oficinas do Eco Kids, as crianças fazem atividades simples para cuidar do planeta.',
  'Elas podem plantar sementes, reutilizar caixas, criar lixeiras coloridas, economizar água e observar a natureza com cuidado.',
  'Pequenas ações fazem grande diferença.'
].join(' ');

export function WorkshopsPage() {
  return (
    <PageLayout
      eyebrow="Oficinas práticas"
      title="Mãos pequenas, grande cuidado"
      subtitle="Atividades rápidas para aprender fazendo, sempre com ajuda de um adulto quando precisar."
      icon={<Sprout size={36} />}
      speechText={workshopsSpeechText}
    >
      <section className="callout-banner" aria-label="Convite para participar">
        <Paintbrush aria-hidden="true" size={36} />
        <div>
          <h2>Vamos tentar?</h2>
          <p>
            Você consegue ajudar o planeta com atitudes simples em casa, na
            escola e nos lugares que visita.
          </p>
        </div>
      </section>

      <section className="card-grid" aria-label="Lista de oficinas">
        {workshops.map((workshop) => (
          <ActivityCard key={workshop.title} workshop={workshop} />
        ))}
      </section>
    </PageLayout>
  );
}
