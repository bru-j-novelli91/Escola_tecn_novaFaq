import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Volume2,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  ShieldAlert,
  HelpCircle,
  MessageSquare,
  Sparkles,
  Pause,
  ArrowRight,
  BrainCircuit,
  CreditCard,
  FileText,
  GraduationCap,
  Sparkle
} from 'lucide-react';
import { ChatMessage } from '../types';
import { TECH_NOVA_FAQ } from '../data/mockData';

const TypewriterText: React.FC<{ text: string; isLatest: boolean }> = ({ text, isLatest }) => {
  const [displayedText, setDisplayedText] = useState(isLatest ? '' : text);

  useEffect(() => {
    if (!isLatest) {
      setDisplayedText(text);
      return;
    }

    let currentIndex = 0;
    setDisplayedText('');

    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 12);

    return () => clearInterval(interval);
  }, [text, isLatest]);

  return <p className="whitespace-pre-wrap font-sans">{displayedText}</p>;
};

export const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-init',
      sender: 'assistant',
      text: 'Olá! Sou o Beto, o assistente virtual da Escola Tech_Nova! 🚀\n\nEstou aqui para tirar suas dúvidas sobre nossos cursos (Excel, Inteligência Artificial, Power BI, Programação e Análise de Dados), te ajudar com o processo de matrícula, boletos bancários e opções de pagamento (PIX com 10% OFF, Cartão até 12x ou Boleto parcelado).\n\nComo posso te ajudar hoje?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleQuickQuestion = (qText: string) => {
    setInput(qText);
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const historyPayload = messages.concat(userMsg).map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyPayload }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        const assistantMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'assistant',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error(data.error || 'Erro no atendimento');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: 'Olá! Como Beto, assistente da Escola Tech_Nova, essa informação específica não consta no nosso FAQ oficial. Entre em contato com nossos consultores para maiores detalhes!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAudio = async (msg: ChatMessage) => {
    if (playingAudioId === msg.id) {
      if (audioRef.current) {
        audioRef.current.pause();
        setPlayingAudioId(null);
      }
      return;
    }

    try {
      setLoadingAudioId(msg.id);

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: msg.text }),
      });

      const data = await res.json();
      if (data.audio) {
        const binaryStr = atob(data.audio);
        const bytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
          bytes[i] = binaryStr.charCodeAt(i);
        }

        const wavHeader = createWavHeader(bytes.length, 24000, 1, 16);
        const wavBytes = new Uint8Array(wavHeader.length + bytes.length);
        wavBytes.set(wavHeader, 0);
        wavBytes.set(bytes, wavHeader.length);

        const blob = new Blob([wavBytes], { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(blob);

        if (audioRef.current) {
          audioRef.current.pause();
        }
        const audio = new Audio(audioUrl);
        audioRef.current = audio;

        audio.onended = () => setPlayingAudioId(null);
        audio.onerror = () => setPlayingAudioId(null);

        await audio.play();
        setPlayingAudioId(msg.id);
      } else {
        throw new Error('Falha ao obter áudio');
      }
    } catch (err) {
      console.error(err);
      alert('Não foi possível reproduzir a voz do Beto no momento.');
    } finally {
      setLoadingAudioId(null);
    }
  };

  const createWavHeader = (dataLength: number, sampleRate: number, numChannels: number, bitsPerSample: number) => {
    const buffer = new ArrayBuffer(44);
    const view = new DataView(buffer);

    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + dataLength, true);
    writeString(view, 8, 'WAVE');

    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, (sampleRate * numChannels * bitsPerSample) / 8, true);
    view.setUint16(32, (numChannels * bitsPerSample) / 8, true);
    view.setUint16(34, bitsPerSample, true);

    writeString(view, 36, 'data');
    view.setUint32(40, dataLength, true);

    return new Uint8Array(buffer);
  };

  const writeString = (view: DataView, offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 bg-slate-950 min-h-screen text-slate-100 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Beto's Profile & Quick Category Shortcuts */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
            
            {/* Avatar do Beto */}
            <div className="mb-4 relative w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 shadow-lg shadow-cyan-500/10">
              <BrainCircuit className="w-9 h-9 text-cyan-400" strokeWidth={1.5} />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900"></span>
            </div>

            <span className="text-[10px] tracking-[0.2em] uppercase text-cyan-400 font-bold block mb-1">
              Assistente Virtual Oficial // Escola Tech_Nova
            </span>
            <h2 className="text-2xl font-bold italic text-white tracking-tight mb-2">
              Atendimento do Beto
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Olá! Sou o Beto. Posso te ajudar com dúvidas sobre matrículas, parcelamento no boleto, formas de pagamento e nossos cursos de tecnologia.
            </p>

            {/* Topic Badges */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => handleQuickQuestion('Quais os cursos oferecidos pela Escola Tech_Nova?')}
                className="p-2.5 bg-slate-950/60 border border-slate-800 hover:border-cyan-500 rounded-xl text-left flex items-center gap-2 transition-all group"
              >
                <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-white">Cursos Vendidos</span>
              </button>

              <button
                onClick={() => handleQuickQuestion('Quais são as formas de pagamento aceitas?')}
                className="p-2.5 bg-slate-950/60 border border-slate-800 hover:border-cyan-500 rounded-xl text-left flex items-center gap-2 transition-all group"
              >
                <CreditCard className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-white">Formas Pagamento</span>
              </button>

              <button
                onClick={() => handleQuickQuestion('Como funciona o pagamento parcelado no boleto bancário?')}
                className="p-2.5 bg-slate-950/60 border border-slate-800 hover:border-cyan-500 rounded-xl text-left flex items-center gap-2 transition-all group"
              >
                <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-white">Ajuda Boleto</span>
              </button>

              <button
                onClick={() => handleQuickQuestion('Como faço para me matricular no curso?')}
                className="p-2.5 bg-slate-950/60 border border-slate-800 hover:border-cyan-500 rounded-xl text-left flex items-center gap-2 transition-all group"
              >
                <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-white">Como Matricular</span>
              </button>
            </div>

            <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-[11px] text-slate-300 space-y-2 mb-4">
              <div className="flex items-start gap-2 text-cyan-400 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Respostas baseadas no FAQ Oficial da Tech_Nova</span>
              </div>
              <div className="flex items-start gap-2 text-slate-400">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400" />
                <span>Suporte oficial para alunos e matriculados</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4">
              <h3 className="text-[10px] tracking-[0.2em] uppercase font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                Atalhos Rápidos de Perguntas:
              </h3>
              <div className="space-y-2">
                {TECH_NOVA_FAQ.slice(0, 5).map((faq) => (
                  <button
                    key={faq.id}
                    onClick={() => handleQuickQuestion(faq.question)}
                    className="w-full text-left text-xs p-2.5 bg-slate-950/40 hover:bg-cyan-500 hover:text-slate-950 border border-slate-800 rounded-xl transition-all flex items-center justify-between group font-medium"
                  >
                    <span className="pr-2 line-clamp-1">{faq.question}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Stream Chat with Beto */}
        <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl flex flex-col h-[680px] shadow-2xl backdrop-blur-md overflow-hidden">
          {/* Chat Stream Header */}
          <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                <BrainCircuit className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-100">
                    Beto // Atendimento Tech_Nova
                  </span>
                  <span className="px-2 py-0.5 text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full font-bold">
                    Online
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 mt-0.5">
                  Tire suas dúvidas sobre cursos, matrícula e boletos
                </span>
              </div>
            </div>

            <span className="text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full font-bold">
              FAQ Oficial
            </span>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[80%] p-4 text-xs leading-relaxed rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium shadow-lg shadow-cyan-500/10 rounded-br-sm'
                      : 'bg-slate-950/60 text-slate-200 border border-slate-800/80 rounded-bl-sm'
                  }`}
                >
                  {m.sender === 'assistant' && (
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/80">
                      <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-cyan-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Beto - Escola Tech_Nova
                      </span>
                      <span className="text-[10px] text-slate-500">{m.timestamp}</span>
                    </div>
                  )}

                  {m.sender === 'assistant' ? (
                    <TypewriterText text={m.text} isLatest={m.id === messages[messages.length - 1]?.id} />
                  ) : (
                    <p className="whitespace-pre-wrap font-sans">{m.text}</p>
                  )}

                  {m.sender === 'user' && (
                    <div className="text-right text-[10px] text-slate-950/70 mt-1 font-semibold">
                      {m.timestamp}
                    </div>
                  )}

                  {m.sender === 'assistant' && (
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => handlePlayAudio(m)}
                        disabled={loadingAudioId === m.id}
                        className="text-[10px] uppercase tracking-[0.15em] font-medium text-slate-300 hover:text-cyan-400 flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 border border-slate-800 rounded-lg transition-colors shadow-sm"
                      >
                        {loadingAudioId === m.id ? (
                          <Loader2 className="w-3 h-3 animate-spin text-cyan-400" />
                        ) : playingAudioId === m.id ? (
                          <>
                            <Pause className="w-3 h-3 text-amber-400" />
                            <span>Pausar Voz</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3 text-cyan-400" />
                            <span>Ouvir Voz do Beto</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => copyToClipboard(m.text, m.id)}
                        className="text-[10px] uppercase tracking-[0.15em] text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors px-2 py-1"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="w-3 h-3 text-cyan-400" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300 flex items-center gap-2 shadow-md">
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                  <span className="italic text-cyan-300">Beto está digitando sua resposta...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Form */}
          <form onSubmit={handleSend} className="p-4 bg-slate-950/60 border-t border-slate-800 flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pergunte ao Beto sobre cursos, matrículas, boleto ou formas de pagamento..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors font-sans"
            />
            
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-xl disabled:opacity-50 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20 shrink-0"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span className="hidden sm:inline">Enviar</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
