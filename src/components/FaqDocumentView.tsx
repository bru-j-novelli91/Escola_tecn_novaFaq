import React, { useState } from 'react';
import {
  Search,
  HelpCircle,
  Volume2,
  Copy,
  Check,
  MessageSquare,
  Filter,
  FileText,
  BookOpen,
  Loader2,
} from 'lucide-react';
import { TECH_NOVA_FAQ } from '../data/mockData';
import { FAQItem } from '../types';

interface FaqDocumentViewProps {
  onAskInChat: (question: string) => void;
}

export const FaqDocumentView: React.FC<FaqDocumentViewProps> = ({ onAskInChat }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);

  const categories = [
    'Todas',
    'Cursos',
    'Matrículas e Valores',
    'Aulas e Metodologia',
    'Certificados e Carreiras',
    'Suporte e Requisitos',
  ];

  const filteredFaqs = TECH_NOVA_FAQ.filter((item) => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.keywords.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (item: FAQItem) => {
    const fullText = `P: ${item.question}\nR: ${item.answer}`;
    navigator.clipboard.writeText(fullText);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleListenAudio = async (item: FAQItem) => {
    try {
      setLoadingAudioId(item.id);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: `Pergunta: ${item.question}. Resposta: ${item.answer}` }),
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
        const audio = new Audio(URL.createObjectURL(blob));
        await audio.play();
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao carregar o áudio.');
    } finally {
      setLoadingAudioId(null);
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
            Documento Institucional // Versão 2026.1
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
            FAQ Oficial da Escola Tech_Nova
          </h1>
          <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
            Base oficial e exclusiva de conhecimento para atendimento a alunos, pais e interessados.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#9A9792] bg-[#F9F8F6] px-3 py-1.5 border border-[#E5E2DE]">
          <FileText className="w-4 h-4 text-[#1D1D1B]" />
          <span>Total de Perguntas Cadastradas: {TECH_NOVA_FAQ.length}</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#F9F8F6] border border-[#E5E2DE] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Field */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9792]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por palavra-chave (ex: 'desconto', '14 anos', 'certificado')..."
              className="w-full bg-[#FDFCFB] border border-[#E5E2DE] pl-9 pr-4 py-2.5 text-xs text-[#1D1D1B] placeholder-[#9A9792] focus:outline-none focus:border-[#1D1D1B]"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-medium transition-all shrink-0 border ${
                  selectedCategory === cat
                    ? 'bg-[#1D1D1B] text-[#FDFCFB] border-[#1D1D1B]'
                    : 'bg-[#FDFCFB] text-[#1D1D1B] border-[#E5E2DE] hover:border-[#1D1D1B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Items Grid */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="p-12 text-center bg-[#F9F8F6] border border-[#E5E2DE]">
            <HelpCircle className="w-8 h-8 text-[#9A9792] mx-auto mb-2" />
            <p className="text-sm font-serif italic text-[#1D1D1B]">
              Nenhuma pergunta encontrada para o termo "{searchTerm}".
            </p>
            <p className="text-xs text-[#9A9792] mt-1">
              Tente buscar por termos genéricos como "aulas", "pagamento" ou "idade".
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-[#FDFCFB] border border-[#E5E2DE] p-5 sm:p-6 transition-all hover:border-[#1D1D1B]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-[#9A9792] bg-[#F9F8F6] px-2 py-1 border border-[#E5E2DE] shrink-0">
                    #{index + 1}
                  </span>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-emerald-700 block mb-1">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-serif italic text-[#1D1D1B] leading-snug">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                  <button
                    onClick={() => handleListenAudio(faq)}
                    disabled={loadingAudioId === faq.id}
                    className="px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium border border-[#E5E2DE] hover:border-[#1D1D1B] bg-[#F9F8F6] text-[#1D1D1B] flex items-center gap-1"
                    title="Ouvir leitura da resposta"
                  >
                    {loadingAudioId === faq.id ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Volume2 className="w-3 h-3 text-[#1D1D1B]" />
                    )}
                    <span>Ouvir</span>
                  </button>

                  <button
                    onClick={() => handleCopy(faq)}
                    className="px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium border border-[#E5E2DE] hover:border-[#1D1D1B] bg-[#F9F8F6] text-[#1D1D1B] flex items-center gap-1"
                  >
                    {copiedId === faq.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3 text-[#9A9792]" />
                    )}
                    <span>Copiar</span>
                  </button>

                  <button
                    onClick={() => onAskInChat(faq.question)}
                    className="px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium bg-[#1D1D1B] text-[#FDFCFB] hover:bg-[#333] flex items-center gap-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>Perguntar no Chat</span>
                  </button>
                </div>
              </div>

              {/* Answer Content */}
              <div className="pl-0 sm:pl-11 mt-2 text-xs leading-relaxed text-[#1D1D1B] bg-[#F9F8F6] p-4 border border-[#E5E2DE]">
                <p className="whitespace-pre-wrap">{faq.answer}</p>
              </div>

              {/* Keywords footer */}
              <div className="pl-0 sm:pl-11 mt-3 flex items-center gap-1.5 flex-wrap">
                <span className="text-[9px] uppercase tracking-[0.15em] text-[#9A9792]">Tags:</span>
                {faq.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="text-[9px] bg-[#FDFCFB] border border-[#E5E2DE] px-2 py-0.5 text-[#9A9792]"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
