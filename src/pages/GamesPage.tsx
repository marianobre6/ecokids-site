import { Gamepad2, MousePointerClick } from 'lucide-react';
import { GameCard } from '../components/GameCard';
import { PageLayout } from '../components/PageLayout';
import { RecycleSortGame } from '../components/RecycleSortGame';

const gamesSpeechText = [
  'Na página de jogos, a criança aprende brincando.',
  'O jogo Ajude a separar o lixo pede para escolher um item e depois a lixeira correta.',
  'Quando a resposta está certa, aparecem pontos e uma mensagem feliz.',
  'Quando não está certa, o jogo convida a tentar de novo com calma.',
  'O jogo usa programação para reagir aos cliques, contar pontos e mostrar feedback na tela.'
].join(' ');

export function GamesPage() {
  return (
    <PageLayout
      eyebrow="Jogos educativos"
      title="Aprender também é brincar"
      subtitle="Clique, escolha, tente outra vez e descubra como separar o lixo do jeito certo."
      icon={<Gamepad2 size={36} />}
      speechText={gamesSpeechText}
    >
      <section className="game-intro" aria-label="Explicação do jogo">
        <GameCard
          icon="♻️"
          title="Ajude a separar o lixo!"
          description="A missão é colocar cada item na lixeira correta: papel, plástico, orgânico, vidro ou metal."
        >
          <p>
            O jogo usa programação para reagir aos cliques, contar pontos e
            mostrar mensagens na tela.
          </p>
        </GameCard>
        <GameCard
          icon="👆"
          title="Objetivo simples"
          description="Escolha um item, escolha uma lixeira e veja se acertou."
        >
          <p>
            Se errar, tudo bem. A mensagem ajuda a tentar de novo com calma.
          </p>
        </GameCard>
      </section>

      <div className="game-helper">
        <MousePointerClick aria-hidden="true" size={26} />
        <span>Primeiro clique em um item. Depois clique em uma lixeira.</span>
      </div>

      <RecycleSortGame />
    </PageLayout>
  );
}
