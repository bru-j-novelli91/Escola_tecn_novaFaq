import React, { useState } from 'react';
import {
  UserCheck,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';
import { STUDENT_PROFILES, TECH_NOVA_COURSES, TECH_NOVA_FAQ } from '../data/mockData';

interface SimulatorViewProps {
  onAskInChat: (question: string) => void;
}

export const SimulatorView: React.FC<SimulatorViewProps> = ({ onAskInChat }) => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>(STUDENT_PROFILES[0].id);

  const selectedProfile = STUDENT_PROFILES.find((p) => p.id === selectedProfileId) || STUDENT_PROFILES[0];

  const recommendedCourses = TECH_NOVA_COURSES.filter((c) =>
    selectedProfile.recommendedCourseIds.includes(c.id)
  );

  const relevantFaqs = TECH_NOVA_FAQ.filter((f) =>
    selectedProfile.relevantFAQIds.includes(f.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E2DE] pb-6">
        <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#9A9792] block mb-1">
          Guia Personalizado // Escolha o Seu Perfil
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
          Simulador de Perfil & Orientação de Matrícula
        </h1>
        <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
          Descubra qual formação da Escola Tech_Nova combina com suas metas profissionais e tire as dúvidas mais frequentes para o seu momento.
        </p>
      </div>

      {/* Profile Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STUDENT_PROFILES.map((profile) => {
          const isSelected = profile.id === selectedProfileId;
          return (
            <button
              key={profile.id}
              onClick={() => setSelectedProfileId(profile.id)}
              className={`text-left p-6 border transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#1D1D1B] text-[#FDFCFB] border-[#1D1D1B]'
                  : 'bg-[#F9F8F6] text-[#1D1D1B] border-[#E5E2DE] hover:border-[#1D1D1B]'
              }`}
            >
              <div>
                <span className={`text-[9px] uppercase tracking-[0.2em] font-semibold block mb-2 ${
                  isSelected ? 'text-emerald-400' : 'text-[#9A9792]'
                }`}>
                  Perfil Estudantil
                </span>
                <h3 className="text-xl font-serif italic mb-2 leading-tight">
                  {profile.label}
                </h3>
                <p className={`text-xs ${isSelected ? 'text-[#E5E2DE]' : 'text-[#1D1D1B]'}`}>
                  {profile.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.15em]">
                <span>{isSelected ? 'Perfil Selecionado' : 'Selecionar Perfil'}</span>
                <ArrowRight className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-[#9A9792]'}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Profile Detailed Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Recommended Courses */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#F9F8F6] border border-[#E5E2DE] p-6">
            <h2 className="text-xl font-serif italic text-[#1D1D1B] mb-2 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#1D1D1B]" />
              Formações Recomendadas para {selectedProfile.label}
            </h2>
            <p className="text-xs text-[#1D1D1B] leading-relaxed mb-6">
              Com base nos seus objetivos, selecionamos os cursos que trazem o maior retorno de aprendizado e empregabilidade:
            </p>

            <div className="space-y-4">
              {recommendedCourses.map((course) => (
                <div key={course.id} className="bg-[#FDFCFB] border border-[#E5E2DE] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
                      {course.category}
                    </span>
                    <span className="text-xs font-mono text-[#9A9792]">Carga: {course.workload}</span>
                  </div>

                  <h4 className="text-lg font-serif italic text-[#1D1D1B]">
                    {course.title}
                  </h4>
                  <p className="text-xs text-[#1D1D1B]">{course.description}</p>

                  <div className="pt-2 flex items-center justify-between border-t border-[#E5E2DE]">
                    <span className="text-[11px] text-[#9A9792] italic">Duração: {course.duration}</span>
                    <button
                      onClick={() => onAskInChat(`Gostaria de saber os detalhes de matrícula e turmas abertas para o curso ${course.title}.`)}
                      className="text-xs font-semibold uppercase tracking-[0.15em] text-[#1D1D1B] hover:underline flex items-center gap-1"
                    >
                      <span>Consultar Turmas</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Relevant FAQs for this profile */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-6">
            <h2 className="text-xl font-serif italic text-[#1D1D1B] mb-2 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#1D1D1B]" />
              Dúvidas Mais Importantes do FAQ
            </h2>
            <p className="text-xs text-[#9A9792] mb-4">
              Respostas oficiais diretamente do documento institucional:
            </p>

            <div className="space-y-4">
              {relevantFaqs.map((faq) => (
                <div key={faq.id} className="bg-[#F9F8F6] border border-[#E5E2DE] p-4 text-xs space-y-2">
                  <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-[#9A9792] block">
                    {faq.category}
                  </span>
                  <h4 className="font-serif italic text-[#1D1D1B] font-semibold">
                    {faq.question}
                  </h4>
                  <p className="text-[#1D1D1B] leading-relaxed bg-[#FDFCFB] p-2.5 border border-[#E5E2DE]">
                    {faq.answer}
                  </p>
                  <button
                    onClick={() => onAskInChat(faq.question)}
                    className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1D1D1B] hover:underline flex items-center gap-1 pt-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    <span>Perguntar mais no Chat</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E2DE]">
              <button
                onClick={() => onAskInChat(`Sou ${selectedProfile.label} e gostaria de orientação para fazer minha matrícula.`)}
                className="w-full bg-[#1D1D1B] text-[#FDFCFB] py-3 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333] transition-all text-center block"
              >
                Fazer Atendimento de Matrícula no Chat AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
