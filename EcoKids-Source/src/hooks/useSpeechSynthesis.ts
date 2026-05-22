import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type SpeechTextSource = string | (() => string);

const getVoices = () => {
  if (!('speechSynthesis' in window)) {
    return [];
  }

  return window.speechSynthesis.getVoices();
};

const getBrazilianPortugueseVoice = () => {
  const voices = getVoices();

  return (
    voices.find((voice) => voice.lang.toLowerCase() === 'pt-br') ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('pt')) ??
    null
  );
};

const getTextFromSource = (textSource: SpeechTextSource) =>
  typeof textSource === 'function' ? textSource() : textSource;

export function useSpeechSynthesis(textSource: SpeechTextSource) {
  const isSupported = useMemo(
    () =>
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      'SpeechSynthesisUtterance' in window,
    []
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    isSupported
      ? 'Pronto para ler a página.'
      : 'Seu navegador não suporta leitura em voz alta.'
  );
  const [availableVoiceVersion, setAvailableVoiceVersion] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!isSupported) {
      setStatusMessage('Seu navegador não suporta leitura em voz alta.');
      return;
    }

    const updateVoices = () => {
      setAvailableVoiceVersion((version) => version + 1);
    };

    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
    updateVoices();

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) {
      return;
    }

    window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setIsSpeaking(false);
    setStatusMessage('Leitura parada.');
  }, [isSupported]);

  const speak = useCallback(() => {
    if (!isSupported) {
      setStatusMessage('Seu navegador não suporta leitura em voz alta.');
      return;
    }

    const text = getTextFromSource(textSource).replace(/\s+/g, ' ').trim();

    if (text.length === 0) {
      setStatusMessage('Não encontrei texto para ler nesta página.');
      return;
    }

    const portugueseVoice = getBrazilianPortugueseVoice();

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    if (portugueseVoice) {
      utterance.voice = portugueseVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setStatusMessage(
        portugueseVoice
          ? 'Lendo a página...'
          : 'A voz em português pode depender do navegador ou do sistema, mas a leitura continuará usando a voz disponível.'
      );
    };
    utterance.onend = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
      setStatusMessage('Leitura concluída.');
    };
    utterance.onerror = () => {
      utteranceRef.current = null;
      setIsSpeaking(false);
      setStatusMessage(
        'Não foi possível iniciar a leitura. Tente clicar novamente no botão.'
      );
    };

    utteranceRef.current = utterance;
    setIsSpeaking(true);
    setStatusMessage(
      portugueseVoice
        ? 'Lendo a página...'
        : 'A voz em português pode depender do navegador ou do sistema, mas a leitura continuará usando a voz disponível.'
    );
    window.speechSynthesis.speak(utterance);
  }, [availableVoiceVersion, isSupported, textSource]);

  return {
    isSupported,
    isSpeaking,
    statusMessage,
    speak,
    stop
  };
}
