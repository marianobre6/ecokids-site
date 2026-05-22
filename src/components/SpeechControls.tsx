import { Square, Volume2 } from 'lucide-react';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface SpeechControlsProps {
  text: string;
}

export function SpeechControls({ text }: SpeechControlsProps) {
  const getReadableText = () => {
    const fallbackText =
      document
        .querySelector<HTMLElement>('main[data-readable="true"]')
        ?.innerText.replace(/\s+/g, ' ')
        .trim() ?? '';

    return text.trim() || fallbackText;
  };

  const { isSupported, isSpeaking, statusMessage, speak, stop } =
    useSpeechSynthesis(getReadableText);

  return (
    <section className="speech-controls" aria-label="Leitura em voz alta">
      <div className="speech-actions">
        <button
          className="button button-primary"
          type="button"
          onClick={speak}
          disabled={!isSupported}
          aria-label="Ler página em voz alta"
        >
          <Volume2 aria-hidden="true" size={22} />
          <span>Ler página em voz alta</span>
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={stop}
          disabled={!isSupported || !isSpeaking}
          aria-label="Parar leitura"
        >
          <Square aria-hidden="true" size={20} />
          <span>Parar leitura</span>
        </button>
      </div>
      <p className="speech-note" aria-live="polite">
        {statusMessage}
      </p>
    </section>
  );
}
