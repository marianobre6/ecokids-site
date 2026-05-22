import { Leaf, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { TipCard } from '../components/TipCard';
import { dailyChallenges, sustainabilityTips } from '../data/tips';

const sustainabilitySpeechText = [
  'Sustentabilidade é cuidar do planeta nas pequenas escolhas do dia.',
  'Crianças podem separar lixo, economizar água, apagar luzes, reutilizar materiais, cuidar das plantas e respeitar os animais.',
  'Cada atitude ajuda a casa, a escola, o bairro e a natureza.'
].join(' ');

const getInitialChallengeIndex = () => new Date().getDate() % dailyChallenges.length;

export function SustainabilityPage() {
  const [challengeIndex, setChallengeIndex] = useState(getInitialChallengeIndex);
  const currentChallenge = dailyChallenges[challengeIndex];

  const handleNextChallenge = () => {
    setChallengeIndex((currentIndex) => (currentIndex + 1) % dailyChallenges.length);
  };

  return (
    <PageLayout
      eyebrow="Hábitos sustentáveis"
      title="Cuidar do planeta todos os dias"
      subtitle="Atitudes pequenas ajudam a natureza, os animais e as pessoas ao nosso redor."
      icon={<Leaf size={36} />}
      speechText={sustainabilitySpeechText}
    >
      <section className="daily-challenge" aria-labelledby="daily-challenge-title">
        <div>
          <p className="eyebrow">Desafio Eco Kids do Dia</p>
          <h2 id="daily-challenge-title">{currentChallenge}</h2>
          <p>Faça com carinho e conte para alguém como foi.</p>
        </div>
        <button className="button button-primary" type="button" onClick={handleNextChallenge}>
          <RefreshCw aria-hidden="true" size={21} />
          <span>Novo desafio</span>
        </button>
      </section>

      <section className="card-grid" aria-label="Dicas de sustentabilidade">
        {sustainabilityTips.map((tip) => (
          <TipCard key={tip.title} tip={tip} />
        ))}
      </section>
    </PageLayout>
  );
}
