import React, { useState, useRef } from 'react';
import {
  Languages,
  Mic,
  Square,
  Play,
  Pause,
  Volume2,
  FileText,
  Subtitles,
  ListChecks,
  Sparkles,
  Loader2,
  Copy,
  Check,
  Globe,
  Upload,
} from 'lucide-react';

interface TranscriptTranslatorViewProps {
  onAskInChat?: (question: string) => void;
}

const TARGET_LANGUAGES = [
  { code: 'en', name: 'Inglês (English)', label: 'Inglês' },
  { code: 'es', name: 'Espanhol (Español)', label: 'Espanhol' },
  { code: 'fr', name: 'Francês (Français)', label: 'Francês' },
  { code: 'de', name: 'Alemão (Deutsch)', label: 'Alemão' },
  { code: 'it', name: 'Italiano (Italiano)', label: 'Italiano' },
  { code: 'zh', name: 'Mandarim / Chinês (中文)', label: 'Mandarim' },
  { code: 'ja', name: 'Japonês (日本語)', label: 'Japonês' },
  { code: 'ko', name: 'Coreano (한국어)', label: 'Coreano' },
  { code: 'ru', name: 'Russo (Русский)', label: 'Russo' },
  { code: 'ar', name: 'Árabe (العربية)', label: 'Árabe' },
];

const LESSON_PRESETS = [
  {
    title: 'Aula: Introdução à IA e Engenharia de Prompt',
    text: 'Sejam bem-vindos à aula de Inteligência Artificial da Escola Tech_Nova. Hoje vamos aprender como construir prompts estruturados para otimizar fluxos de trabalho, automatizar a criação de relatórios e utilizar modelos de linguagem generativa no dia a dia corporativo com foco em produtividade.',
  },
  {
    title: 'Módulo: Dashboards de Power BI & DAX',
    text: 'Nesta aula prática do curso de Power BI da Tech_Nova, abordaremos a modelagem de dados no schema estrela e o uso de funções DAX como CALCULATE, SUMX e SAMEPERIODLASTYEAR para construir relatórios financeiros dinâmicos e de alto impacto visual.',
  },
  {
    title: 'Boas-Vindas & Diretrizes de Matrícula',
    text: 'A Escola Tech_Nova é uma instituição de ensino focada na capacitação em tecnologia para jovens estudantes e adultos a partir de 14 anos. Todos os nossos cursos possuem suporte tira-dúvidas contínuo, material didático incluso e certificado de conclusão reconhecido.',
  },
];

export const TranscriptTranslatorView: React.FC<TranscriptTranslatorViewProps> = () => {
  const [inputMode, setInputMode] = useState<'text' | 'mic'>('text');
  const [transcriptText, setTranscriptText] = useState(LESSON_PRESETS[0].text);
  const [targetLanguage, setTargetLanguage] = useState('Inglês (English)');
  const [customLanguage, setCustomLanguage] = useState('');
  
  // Microphone recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedAudioBase64, setRecordedAudioBase64] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<any>(null);

  // Results state
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    originalTranscript: string;
    translatedTranscript: string;
    targetLanguageName: string;
    summaryPoints: string[];
    srtSubtitles: string;
  } | null>(null);

  const [activeOutputTab, setActiveOutputTab] = useState<'translated' | 'original' | 'summary' | 'srt'>('translated');
  const [copied, setCopied] = useState(false);

  // Audio Playback for TTS
  const [isPlayingTts, setIsPlayingTts] = useState(false);
  const [loadingTts, setLoadingTts] = useState(false);
  const [ttsAudioObj, setTtsAudioObj] = useState<HTMLAudioElement | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);

        const reader = new FileReader();
        reader.onloadend = () => {
          setRecordedAudioBase64(reader.result as string);
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error(err);
      alert('Não foi possível acessar o microfone para gravação.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleTranscribeAndTranslate = async () => {
    const languageToUse = customLanguage.trim() || targetLanguage;

    if (inputMode === 'text' && !transcriptText.trim()) {
      alert('Digite ou selecione um texto para transcrição e tradução.');
      return;
    }
    if (inputMode === 'mic' && !recordedAudioBase64) {
      alert('Grave um áudio primeiro antes de transcrever.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/transcribe-translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcriptText: inputMode === 'text' ? transcriptText : undefined,
          audioBase64: inputMode === 'mic' ? recordedAudioBase64 : undefined,
          targetLanguage: languageToUse,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Falha na tradução');
      }

      setResult(data);
      setActiveOutputTab('translated');
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Erro ao processar transcrição e tradução.');
    } finally {
      setLoading(false);
    }
  };

  const handlePlayTts = async (textToRead: string) => {
    if (isPlayingTts) {
      if (ttsAudioObj) {
        ttsAudioObj.pause();
        setIsPlayingTts(false);
      }
      return;
    }

    try {
      setLoadingTts(true);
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

        newAudio.onended = () => setIsPlayingTts(false);
        newAudio.onerror = () => setIsPlayingTts(false);

        setTtsAudioObj(newAudio);
        await newAudio.play();
        setIsPlayingTts(true);
      }
    } catch (err) {
      console.error(err);
      alert('Não foi possível gerar a leitura em voz.');
    } finally {
      setLoadingTts(false);
    }
  };

  const writeString = (view: DataView, offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E2DE] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#9A9792] block mb-1">
            Transcrição & Tradução de Videoaulas // Gemini Multilíngue
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
            Tradutor de Transcrição de Vídeos
          </h1>
          <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
            Transcreva o áudio de aulas ou cole roteiros e traduza com fidelidade para qualquer idioma do mundo com legendas e resumo.
          </p>
        </div>

        <div className="bg-[#F9F8F6] border border-[#E5E2DE] px-4 py-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#1D1D1B]">
          <Globe className="w-4 h-4 text-emerald-600" />
          <span>+100 Idiomas Suportados</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Target Language Selection */}
          <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-5 space-y-3">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1D1D1B] block">
              1. Selecione o Idioma de Destino para Tradução:
            </label>

            <select
              value={targetLanguage}
              onChange={(e) => {
                setTargetLanguage(e.target.value);
                setCustomLanguage('');
              }}
              className="w-full bg-[#F9F8F6] border border-[#E5E2DE] p-3 text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B]"
            >
              {TARGET_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.name}>
                  {lang.name}
                </option>
              ))}
            </select>

            <div className="pt-2 border-t border-[#E5E2DE]">
              <span className="text-[10px] uppercase tracking-[0.15em] text-[#9A9792] block mb-1">
                Ou digite outro idioma específico:
              </span>
              <input
                type="text"
                value={customLanguage}
                onChange={(e) => setCustomLanguage(e.target.value)}
                placeholder="Ex: Holandês, Sueco, Esperanto..."
                className="w-full bg-[#F9F8F6] border border-[#E5E2DE] p-2 text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B]"
              />
            </div>
          </div>

          {/* Mode Switcher */}
          <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-5 space-y-4">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1D1D1B] block">
              2. Escolha o Formato da Transcrição:
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setInputMode('text')}
                className={`py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.1em] border flex items-center justify-center gap-2 transition-all ${
                  inputMode === 'text'
                    ? 'bg-[#1D1D1B] text-[#FDFCFB] border-[#1D1D1B]'
                    : 'bg-[#F9F8F6] text-[#1D1D1B] border-[#E5E2DE]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Texto / Roteiro</span>
              </button>

              <button
                onClick={() => setInputMode('mic')}
                className={`py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.1em] border flex items-center justify-center gap-2 transition-all ${
                  inputMode === 'mic'
                    ? 'bg-[#1D1D1B] text-[#FDFCFB] border-[#1D1D1B]'
                    : 'bg-[#F9F8F6] text-[#1D1D1B] border-[#E5E2DE]'
                }`}
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Gravar Áudio</span>
              </button>
            </div>

            {/* Input Content based on mode */}
            {inputMode === 'text' ? (
              <div className="space-y-3 pt-2">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#9A9792] block">
                    Carregar modelo de aula de exemplo:
                  </span>
                  <div className="space-y-1">
                    {LESSON_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => setTranscriptText(preset.text)}
                        className="w-full text-left p-2 bg-[#F9F8F6] hover:bg-[#E5E2DE] border border-[#E5E2DE] text-[11px] text-[#1D1D1B] font-serif italic truncate block"
                      >
                        {preset.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <textarea
                    value={transcriptText}
                    onChange={(e) => setTranscriptText(e.target.value)}
                    rows={6}
                    className="w-full bg-[#F9F8F6] border border-[#E5E2DE] p-3 text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B] resize-none leading-relaxed"
                    placeholder="Cole aqui a transcrição, áudio do YouTube ou notas da videoaula..."
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-2">
                <div className="bg-[#F9F8F6] border border-[#E5E2DE] p-6 text-center space-y-4">
                  {isRecording ? (
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-red-100 border border-red-300 text-red-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                        <Mic className="w-6 h-6" />
                      </div>
                      <div className="text-sm font-mono font-bold text-red-600">
                        Gravando: {recordingTime}s
                      </div>
                      <button
                        onClick={stopRecording}
                        className="bg-red-600 text-white py-2 px-6 text-xs font-bold uppercase tracking-[0.15em] hover:bg-red-700 transition-all flex items-center gap-2 mx-auto"
                      >
                        <Square className="w-3.5 h-3.5" />
                        <span>Parar Gravação</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-[#1D1D1B] text-[#FDFCFB] rounded-full flex items-center justify-center mx-auto">
                        <Mic className="w-6 h-6" />
                      </div>
                      <span className="text-xs text-[#1D1D1B] block font-medium">
                        Fale a aula ou trecho de vídeo no microfone
                      </span>
                      <button
                        onClick={startRecording}
                        className="bg-[#1D1D1B] text-[#FDFCFB] py-2 px-6 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#333] transition-all flex items-center gap-2 mx-auto"
                      >
                        <Mic className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Iniciar Gravação</span>
                      </button>
                    </div>
                  )}

                  {recordedAudioUrl && !isRecording && (
                    <div className="pt-3 border-t border-[#E5E2DE] text-left">
                      <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-emerald-700 block mb-1">
                        Áudio Gravado com Sucesso!
                      </span>
                      <audio src={recordedAudioUrl} controls className="w-full h-8" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleTranscribeAndTranslate}
              disabled={loading}
              className="w-full bg-[#1D1D1B] text-[#FDFCFB] py-3.5 px-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#333] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FDFCFB]" />
                  <span>Processando Transcrição e Tradução...</span>
                </>
              ) : (
                <>
                  <Languages className="w-4 h-4 text-emerald-400" />
                  <span>Transcrever & Traduzir para {customLanguage || targetLanguage}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-6">
          {result ? (
            <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-6 space-y-6">
              {/* Target Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E5E2DE] pb-4 gap-3">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                    Tradução em {result.targetLanguageName}
                  </span>
                  <h3 className="text-xl font-serif italic text-[#1D1D1B] mt-1">
                    Resultado da Transcrição Multilíngue
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyText(
                      activeOutputTab === 'translated'
                        ? result.translatedTranscript
                        : activeOutputTab === 'original'
                        ? result.originalTranscript
                        : activeOutputTab === 'srt'
                        ? result.srtSubtitles
                        : result.summaryPoints.join('\n')
                    )}
                    className="bg-[#F9F8F6] border border-[#E5E2DE] hover:border-[#1D1D1B] text-[#1D1D1B] px-3 py-1.5 text-[10px] uppercase font-bold tracking-[0.15em] flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                  </button>

                  <button
                    onClick={() => handlePlayTts(result.translatedTranscript)}
                    disabled={loadingTts}
                    className="bg-[#1D1D1B] text-[#FDFCFB] px-3 py-1.5 text-[10px] uppercase font-bold tracking-[0.15em] flex items-center gap-1.5 hover:bg-[#333]"
                  >
                    {loadingTts ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isPlayingTts ? (
                      <Pause className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    <span>{isPlayingTts ? 'Pausar' : 'Ouvir em Voz'}</span>
                  </button>
                </div>
              </div>

              {/* Result Tabs */}
              <div className="flex border-b border-[#E5E2DE] overflow-x-auto gap-1">
                <button
                  onClick={() => setActiveOutputTab('translated')}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-all border-b-2 ${
                    activeOutputTab === 'translated'
                      ? 'border-[#1D1D1B] text-[#1D1D1B]'
                      : 'border-transparent text-[#9A9792] hover:text-[#1D1D1B]'
                  }`}
                >
                  Tradução ({result.targetLanguageName})
                </button>

                <button
                  onClick={() => setActiveOutputTab('original')}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-all border-b-2 ${
                    activeOutputTab === 'original'
                      ? 'border-[#1D1D1B] text-[#1D1D1B]'
                      : 'border-transparent text-[#9A9792] hover:text-[#1D1D1B]'
                  }`}
                >
                  Original
                </button>

                <button
                  onClick={() => setActiveOutputTab('summary')}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-all border-b-2 ${
                    activeOutputTab === 'summary'
                      ? 'border-[#1D1D1B] text-[#1D1D1B]'
                      : 'border-transparent text-[#9A9792] hover:text-[#1D1D1B]'
                  }`}
                >
                  Resumo
                </button>

                <button
                  onClick={() => setActiveOutputTab('srt')}
                  className={`px-4 py-2 text-[11px] uppercase tracking-[0.15em] font-semibold transition-all border-b-2 ${
                    activeOutputTab === 'srt'
                      ? 'border-[#1D1D1B] text-[#1D1D1B]'
                      : 'border-transparent text-[#9A9792] hover:text-[#1D1D1B]'
                  }`}
                >
                  Legendas .SRT
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="bg-[#F9F8F6] p-5 border border-[#E5E2DE]">
                {activeOutputTab === 'translated' && (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#9A9792] block">
                      Texto Traduzido para {result.targetLanguageName}:
                    </span>
                    <p className="text-xs leading-relaxed text-[#1D1D1B] whitespace-pre-wrap font-sans">
                      {result.translatedTranscript}
                    </p>
                  </div>
                )}

                {activeOutputTab === 'original' && (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#9A9792] block">
                      Transcrição Original em Português:
                    </span>
                    <p className="text-xs leading-relaxed text-[#1D1D1B] whitespace-pre-wrap font-sans">
                      {result.originalTranscript}
                    </p>
                  </div>
                )}

                {activeOutputTab === 'summary' && (
                  <div className="space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#9A9792] block">
                      Pontos Principais & Resumo Educacional ({result.targetLanguageName}):
                    </span>
                    <ul className="space-y-2">
                      {result.summaryPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#1D1D1B]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeOutputTab === 'srt' && (
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#9A9792] block">
                      Formato de Legendas (.SRT):
                    </span>
                    <pre className="text-xs font-mono text-[#1D1D1B] bg-[#FDFCFB] p-4 border border-[#E5E2DE] whitespace-pre-wrap overflow-x-auto">
                      {result.srtSubtitles}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-[#1D1D1B] text-[#FDFCFB] p-8 border border-[#1D1D1B] min-h-[420px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 bg-[#2A2A28] rounded-full text-emerald-400">
                <Languages className="w-8 h-8" />
              </div>
              <h3 className="font-serif italic text-xl text-[#FDFCFB]">
                Aguardando Transcrição de Vídeo
              </h3>
              <p className="text-xs text-[#9A9792] max-w-md leading-relaxed">
                Grave um áudio no microfone ou insira o texto/roteiro da videoaula à esquerda para gerar a tradução instantânea em qualquer idioma.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
