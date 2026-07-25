import React, { useState } from 'react';
import { Navbar, ActiveTabType } from './components/Navbar';
import { ChatView } from './components/ChatView';
import { FaqDocumentView } from './components/FaqDocumentView';
import { CoursesView } from './components/CoursesView';
import { SimulatorView } from './components/SimulatorView';
import { AudioFaqView } from './components/AudioFaqView';
import { ImageGeneratorView } from './components/ImageGeneratorView';
import { TranscriptTranslatorView } from './components/TranscriptTranslatorView';
import { ShieldCheck, PhoneCall, Mail, MapPin } from 'lucide-react';
import { INSTITUTION_INFO } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTabType>('chat');
  const [chatInitialQuestion, setChatInitialQuestion] = useState<string | null>(null);

  const handleAskInChat = (questionText: string) => {
    setActiveTab('chat');
    // Scroll or pass question
    setChatInitialQuestion(questionText);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1D1D1B] font-sans flex flex-col selection:bg-[#1D1D1B] selection:text-[#FDFCFB]">
      {/* Editorial Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content View */}
      <main className="flex-1 pb-16">
        {activeTab === 'chat' && <ChatView />}
        {activeTab === 'faq' && <FaqDocumentView onAskInChat={handleAskInChat} />}
        {activeTab === 'courses' && <CoursesView onAskInChat={handleAskInChat} />}
        {activeTab === 'simulator' && <SimulatorView onAskInChat={handleAskInChat} />}
        {activeTab === 'audio' && <AudioFaqView />}
        {activeTab === 'image' && <ImageGeneratorView onAskInChat={handleAskInChat} />}
        {activeTab === 'transcript' && <TranscriptTranslatorView onAskInChat={handleAskInChat} />}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E5E2DE] bg-[#F9F8F6] text-[#1D1D1B] py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 text-xs border-b border-[#E5E2DE] pb-8">
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2 font-serif text-lg italic text-[#1D1D1B]">
              <ShieldCheck className="w-5 h-5 text-[#1D1D1B]" />
              <span>{INSTITUTION_INFO.name}</span>
            </div>
            <p className="text-[#9A9792] leading-relaxed">
              {INSTITUTION_INFO.tagline}. Cursos práticos de Inteligência Artificial, Power BI, Programação e Análise de Dados.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1D1D1B] block">
              Atendimento e Suporte
            </span>
            <div className="space-y-1 text-[#1D1D1B]">
              <p className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#9A9792]" />
                <span>WhatsApp: {INSTITUTION_INFO.whatsapp}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#9A9792]" />
                <span>E-mail: {INSTITUTION_INFO.supportEmail}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9A9792]" />
                <span>{INSTITUTION_INFO.campus}</span>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#1D1D1B] block">
              Diretrizes do FAQ
            </span>
            <p className="text-[#9A9792] leading-relaxed">
              Respostas oficiais geradas exclusivamente com base na documentação da Escola Tech_Nova.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-4 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[#9A9792] uppercase tracking-[0.15em] gap-2">
          <span>© 2026 Escola Tech_Nova. Todos os direitos reservados.</span>
          <span>Base de Conhecimento Oficial // FAQ V2026.1</span>
        </div>
      </footer>
    </div>
  );
}
