'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';

type Props = {
  title: string;
  getText: () => string;
};

export function ListenControls({ title, getText }: Props) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState('');
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    setSupported(true);
    const load = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      const es =
        list.find((v) => v.lang.toLowerCase().startsWith('es') && v.localService) ||
        list.find((v) => v.lang.toLowerCase().startsWith('es')) ||
        list[0];
      if (es) setVoiceURI(es.voiceURI);
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const esVoices = useMemo(
    () => voices.filter((v) => v.lang.toLowerCase().startsWith('es')),
    [voices],
  );

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    setPaused(false);
    utterRef.current = null;
  };

  const play = () => {
    if (!supported) return;
    if (paused) {
      window.speechSynthesis.resume();
      setPaused(false);
      setSpeaking(true);
      return;
    }
    window.speechSynthesis.cancel();
    const text = getText().replace(/\s+/g, ' ').trim();
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(`${title}. ${text}`);
    utter.rate = rate;
    utter.lang = 'es-ES';
    const voice = voices.find((v) => v.voiceURI === voiceURI);
    if (voice) utter.voice = voice;
    utter.onend = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utter.onerror = () => {
      setSpeaking(false);
      setPaused(false);
    };
    utterRef.current = utter;
    window.speechSynthesis.speak(utter);
    setSpeaking(true);
    setPaused(false);
  };

  const pause = () => {
    window.speechSynthesis.pause();
    setPaused(true);
    setSpeaking(false);
  };

  if (!supported) return null;

  return (
    <div className="rounded-2xl border border-cortex-700 bg-cortex-800/60 p-4 backdrop-blur">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-glutamate-500">
        <Volume2 className="h-4 w-4 text-acetylcholine-500" />
        Escuchar capítulo
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {!speaking || paused ? (
          <button
            type="button"
            onClick={play}
            className="inline-flex items-center gap-2 rounded-xl bg-acetylcholine-600 px-3 py-2 text-sm font-medium text-white hover:bg-acetylcholine-500"
          >
            <Play className="h-4 w-4" />
            {paused ? 'Continuar' : 'Reproducir'}
          </button>
        ) : (
          <button
            type="button"
            onClick={pause}
            className="inline-flex items-center gap-2 rounded-xl bg-cortex-700 px-3 py-2 text-sm font-medium text-white hover:bg-cortex-600"
          >
            <Pause className="h-4 w-4" />
            Pausar
          </button>
        )}
        <button
          type="button"
          onClick={stop}
          className="inline-flex items-center gap-2 rounded-xl border border-cortex-600 px-3 py-2 text-sm text-cortex-200 hover:border-cortex-500"
        >
          <Square className="h-3.5 w-3.5" />
          Detener
        </button>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-xs text-cortex-400">
          Velocidad ({rate.toFixed(1)}x)
          <input
            type="range"
            min={0.75}
            max={1.5}
            step={0.05}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="mt-1 w-full accent-acetylcholine-500"
          />
        </label>
        <label className="text-xs text-cortex-400">
          Voz
          <select
            value={voiceURI}
            onChange={(e) => setVoiceURI(e.target.value)}
            className="mt-1 w-full rounded-lg border border-cortex-600 bg-cortex-900 px-2 py-1.5 text-sm text-cortex-100"
          >
            {(esVoices.length ? esVoices : voices).map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-cortex-500">
        Usa la voz del navegador (Web Speech). En móvil, iOS/Safari suele requerir un toque para iniciar el audio.
      </p>
    </div>
  );
}
