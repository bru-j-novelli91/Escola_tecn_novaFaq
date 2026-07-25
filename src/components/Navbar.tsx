import React from 'react';
import { MessageSquare, HelpCircle, BookOpen, UserCheck, Volume2, ShieldCheck, Image as ImageIcon, Languages } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/mockData';

export type ActiveTabType = 'chat' | 'faq' | 'courses' | 'simulator' | 'audio' | 'image' | 'transcript';

interface NavbarProps {
  activeTab: ActiveTabType;
  setActiveTab: (tab: ActiveTabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="w-full bg-[#FDFCFB] border-b border-[#E5E2DE] text-[#1D1D1B]">
      {/* Top Bar Editorial Header */}
      <div className="w-full px-4 sm:px-8 py-3 border-b border-[#E5E2DE] bg-[#F9F8F6] flex flex-wrap items-center justify-between text-[10px] tracking-[0.2em] font-semibold uppercase text-[#9A9792]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>{INSTITUTION_INFO.name} // {INSTITUTION_INFO.campus}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-block">Atendimento com Base no FAQ Oficial</span>
          <span className="text-[#1D1D1B] font-bold">SAC: {INSTITUTION_INFO.whatsapp}</span>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-[#1D1D1B] text-[#FDFCFB] rounded-none">
            <ShieldCheck className="w-6 h-6 stroke-[1.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif font-light tracking-tight italic text-[#1D1D1B]">
                Tech_Nova
              </h1>
              <span className="text-[9px] tracking-[0.25em] uppercase px-2 py-0.5 bg-[#1D1D1B] text-[#FDFCFB] font-medium">
                Escola de Tecnologia
              </span>
            </div>
            <p className="text-xs text-[#9A9792] font-serif italic mt-0.5">
              Cursos de Inteligência Artificial, Power BI, Programação e Análise de Dados para jovens e adultos.
            </p>
          </div>
        </div>

        {/* Navigation Tabs (Editorial Aesthetic) */}
        <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 md:pb-0 border-t md:border-t-0 border-[#E5E2DE] pt-3 md:pt-0">
          <button
            id="tab-chat"
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'chat'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Atendimento AI</span>
          </button>

          <button
            id="tab-faq"
            onClick={() => setActiveTab('faq')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'faq'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Documento FAQ</span>
          </button>

          <button
            id="tab-courses"
            onClick={() => setActiveTab('courses')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'courses'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Cursos</span>
          </button>

          <button
            id="tab-simulator"
            onClick={() => setActiveTab('simulator')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'simulator'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Perfil & Matrícula</span>
          </button>

          <button
            id="tab-audio"
            onClick={() => setActiveTab('audio')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'audio'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>FAQ em Voz</span>
          </button>

          <button
            id="tab-image"
            onClick={() => setActiveTab('image')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'image'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
            <span>Gerador de Imagens</span>
          </button>

          <button
            id="tab-transcript"
            onClick={() => setActiveTab('transcript')}
            className={`px-3 py-2 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase font-medium transition-all flex items-center gap-1.5 border whitespace-nowrap ${
              activeTab === 'transcript'
                ? 'border-[#1D1D1B] bg-[#1D1D1B] text-[#FDFCFB]'
                : 'border-transparent text-[#1D1D1B] opacity-60 hover:opacity-100 hover:border-[#E5E2DE] bg-[#F9F8F6]'
            }`}
          >
            <Languages className="w-3.5 h-3.5 text-emerald-500" />
            <span>Tradução de Vídeos</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
