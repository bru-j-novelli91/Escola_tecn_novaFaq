import React, { useState } from 'react';
import {
  Volume2,
  Play,
  Pause,
  Loader2,
  HelpCircle,
  FileText,
  Sparkles,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import { TECH_NOVA_FAQ } from '../data/mockData';
import { FAQItem } from '../types';

export const AudioFaqView: React.FC = () => {
  const [selectedFaq, setSelectedFaq] = useState<FAQItem>(TECH_NOVA_FAQ[0]);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioObj, setAudioObj] = useState<HTMLAudioElement | null>(null);

  const handlePlayAudio = async (item: FAQItem) => {
    if (isPlaying && selectedFaq.id === item.id) {
      if (audioObj) {
        audioObj.pause();
        setIsPlaying(false);
      }
      return;
    }

    try {
      if (audioObj) {
        audioObj.pause();
      }

      setSelectedFaq(item);
      setLoadingAudio(true);

      const textToRead = `Pergunta: ${item.question}. Resposta oficial da Escola Tech Nova: ${item.answer}`;

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToRead }),
      });

      const data = await res.json();
      if (data.audio) {
        const binaryStr = atob(data.audio);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          bytes[i] = binaryStr.charCodeAt(i);
        }

        const buffer = new ArrayBuffer(44);
        const view = new DataView(buffer);

        writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + bytes.length, true);
        writeString(view, 8, 'WAVE');

        writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, 24000, true);
        view.setUint32(28, (24000 * 1 * 16) / 8, true);
        view.setUint16(32, (1 * 16) / 8, true);
        view.setUint16(34, 16, true);

        writeString(view, 36, 'data');
        view.setUint32(40, bytes.length, true);

        const wavBytes = new Uint8Array(44 + bytes.length);
        wavBytes.set(new Uint8Array(buffer), 0);
        wavBytes.set(bytes, 44);

        const blob = new Blob([wavBytes], { type: 'audio/wav' });
        const newAudio = new Audio(URL.createObjectURL(blob));

        newAudio.onended = () => setIsPlaying(false);
        newAudio.onerror = () => setIsPlaying(false);

        setAudioObj(newAudio);
        await newAudio.play();
        setIsPlaying(true);
      } else {
        throw new Error('Falha ao gerar áudio');
      }
    } catch (err) {
      console.error(err);
      alert('Não foi possível narrar o FAQ no momento.');
    } finally {
      setLoadingAudio(false);
    }
  };

  const writeString = (view: DataView, offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E2DE] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#9A9792] block mb-1">
            Acessibilidade & Narração em Voz // Gemini TTS
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
            Leitor de FAQ em Áudio
          </h1>
          <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
            Ouça as perguntas e respostas do regulamento e cursos da Escola Tech_Nova em narração clara e natural.
          </p>
        </div>

        <div className="bg-[#F9F8F6] border border-[#E5E2DE] px-4 py-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#1D1D1B]">
          <Headphones className="w-4 h-4 text-[#1D1D1B]" />
          <span>Voz Institucional da Escola</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selected Audio Player Card */}
        <div className="lg:col-span-5 bg-[#1D1D1B] text-[#FDFCFB] p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#333] pb-4">
            <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-emerald-400">
              {selectedFaq.category}
            </span>
            <span className="text-xs font-mono text-[#9A9792]">{selectedFaq.id}</span>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9792] block mb-2">
              Pergunta Selecionada:
            </span>
            <h2 className="text-2xl font-serif italic leading-snug">
              {selectedFaq.question}
            </h2>
          </div>

          <div className="bg-[#2A2A28] p-4 border border-[#333] text-xs leading-relaxed text-[#E5E2DE]">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#9A9792] block mb-2 font-semibold">
              Resposta Oficial:
            </span>
            <p className="whitespace-pre-wrap">{selectedFaq.answer}</p>
          </div>

          <button
            onClick={() => handlePlayAudio(selectedFaq)}
            disabled={loadingAudio}
            className="w-full bg-[#FDFCFB] text-[#1D1D1B] py-4 px-6 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#E5E2DE] transition-all flex items-center justify-center gap-3"
          >
            {loadingAudio ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#1D1D1B]" />
                <span>Gerando Voz com IA...</span>
              </>
            ) : isPlaying ? (
              <>
                <Pause className="w-4 h-4 text-amber-600" />
                <span>Pausar Narração</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#1D1D1B]" />
                <span>Ouvir Resposta em Áudio</span>
              </>
            )}
          </button>
        </div>

        {/* Playlist of Questions */}
        <div className="lg:col-span-7 bg-[#FDFCFB] border border-[#E5E2DE] p-6 space-y-4">
          <div className="border-b border-[#E5E2DE] pb-3 flex items-center justify-between">
            <h3 className="text-sm uppercase tracking-[0.15em] font-bold text-[#1D1D1B] flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Selecione Qualquer Dúvida do FAQ:
            </h3>
            <span className="text-xs text-[#9A9792] font-mono">15 Faixas</span>
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {TECH_NOVA_FAQ.map((faq) => {
              const isSelected = selectedFaq.id === faq.id;
              return (
                <div
                  key={faq.id}
                  onClick={() => handlePlayAudio(faq)}
                  className={`p-4 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#F9F8F6] border-[#1D1D1B]'
                      : 'bg-[#FDFCFB] border-[#E5E2DE] hover:border-[#1D1D1B]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 shrink-0 ${isSelected ? 'bg-[#1D1D1B] text-[#FDFCFB]' : 'bg-[#F9F8F6] text-[#1D1D1B]'}`}>
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.15em] font-semibold text-emerald-700 block mb-0.5">
                        {faq.category}
                      </span>
                      <h4 className="text-xs font-serif italic text-[#1D1D1B] font-medium leading-snug">
                        {faq.question}
                      </h4>
                    </div>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#1D1D1B] shrink-0">
                    {isSelected && isPlaying ? 'Reproduzindo' : 'Ouvir'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
