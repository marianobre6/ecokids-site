import { RotateCcw, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { recycleBins, wasteItems, type BinId } from '../data/game';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { FeedbackMessage, type FeedbackType } from './FeedbackMessage';

const gameInstructions =
  'Ajude a separar o lixo. Primeiro escolha um item. Depois escolha a lixeira correta: papel, plástico, orgânico, vidro ou metal. Cada acerto vale dez pontos.';

interface FeedbackState {
  type: FeedbackType;
  message: string;
}

export function RecycleSortGame() {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: 'info',
    message: 'Escolha um item e depois uma lixeira.'
  });
  const { isSupported, speak, stop } = useSpeechSynthesis(gameInstructions);

  const selectedItem = useMemo(
    () => wasteItems.find((item) => item.id === selectedItemId),
    [selectedItemId]
  );
  const completedCount = completedItems.length;
  const allDone = completedCount === wasteItems.length;

  const handleItemClick = (itemId: string) => {
    if (completedItems.includes(itemId)) {
      return;
    }

    setSelectedItemId(itemId);
    const item = wasteItems.find((wasteItem) => wasteItem.id === itemId);
    setFeedback({
      type: 'info',
      message: item ? `Agora escolha a lixeira para: ${item.label}.` : 'Escolha uma lixeira.'
    });
  };

  const handleBinClick = (binId: BinId) => {
    if (!selectedItem) {
      setFeedback({
        type: 'info',
        message: 'Primeiro escolha um item.'
      });
      return;
    }

    if (selectedItem.binId === binId) {
      const nextCompletedItems = [...completedItems, selectedItem.id];
      setCompletedItems(nextCompletedItems);
      setScore((currentScore) => currentScore + 10);
      setSelectedItemId(null);
      setFeedback({
        type: 'success',
        message:
          nextCompletedItems.length === wasteItems.length
            ? 'Muito bem! Você separou todo o lixo.'
            : 'Acertou! O planeta agradece.'
      });
      return;
    }

    setFeedback({
      type: 'error',
      message: 'Quase! Tente outra lixeira com calma.'
    });
  };

  const resetGame = () => {
    stop();
    setSelectedItemId(null);
    setCompletedItems([]);
    setScore(0);
    setFeedback({
      type: 'info',
      message: 'Escolha um item e depois uma lixeira.'
    });
  };

  return (
    <section className="recycle-game" aria-labelledby="game-title">
      <div className="game-header">
        <div>
          <p className="eyebrow">Jogo interativo</p>
          <h2 id="game-title">Ajude a separar o lixo!</h2>
          <p>
            Clique em um item, depois clique na lixeira certa. Cada acerto vale
            pontos.
          </p>
        </div>
        <div className="game-score" aria-label={`Pontuação atual: ${score}`}>
          <span>Pontos</span>
          <strong>{score}</strong>
        </div>
      </div>

      <div className="game-toolbar">
        <button
          className="button button-primary"
          type="button"
          onClick={speak}
          disabled={!isSupported}
          aria-label="Ouvir instruções do jogo"
        >
          <Volume2 aria-hidden="true" size={21} />
          <span>Ouvir instruções do jogo</span>
        </button>
        <button className="button button-secondary" type="button" onClick={resetGame}>
          <RotateCcw aria-hidden="true" size={21} />
          <span>Reiniciar jogo</span>
        </button>
      </div>

      <FeedbackMessage type={feedback.type} message={feedback.message} />

      <div className="game-progress" aria-label={`${completedCount} de ${wasteItems.length} itens separados`}>
        <span>Itens separados</span>
        <strong>
          {completedCount}/{wasteItems.length}
        </strong>
      </div>

      <div className="game-area">
        <section aria-labelledby="items-title">
          <h3 id="items-title">Itens para separar</h3>
          <div className="item-grid">
            {wasteItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              const isCompleted = completedItems.includes(item.id);

              return (
                <button
                  className={`item-button ${isSelected ? 'item-selected' : ''} ${
                    isCompleted ? 'item-completed' : ''
                  }`}
                  type="button"
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  disabled={isCompleted}
                  aria-pressed={isSelected}
                >
                  <span className="item-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  {isCompleted ? <small>Separado</small> : null}
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="bins-title">
          <h3 id="bins-title">Lixeiras</h3>
          <div className="bin-grid">
            {recycleBins.map((bin) => (
              <button
                className={`bin-button bin-${bin.id}`}
                type="button"
                key={bin.id}
                onClick={() => handleBinClick(bin.id)}
              >
                <span className="bin-icon" aria-hidden="true">
                  {bin.icon}
                </span>
                <span>{bin.label}</span>
                <small>{bin.helper}</small>
              </button>
            ))}
          </div>
        </section>
      </div>

      {allDone ? (
        <div className="celebration" role="status">
          <strong>Missão completa!</strong>
          <span>Você mostrou que reciclar pode ser divertido.</span>
        </div>
      ) : null}
    </section>
  );
}
