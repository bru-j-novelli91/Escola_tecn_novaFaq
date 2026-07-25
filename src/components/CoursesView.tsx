import React from 'react';
import {
  BookOpen,
  Clock,
  Calendar,
  Award,
  CheckCircle2,
  Users,
  MessageSquare,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import { TECH_NOVA_COURSES } from '../data/mockData';

interface CoursesViewProps {
  onAskInChat: (question: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({ onAskInChat }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E2DE] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#9A9792] block mb-1">
            Formações Práticas // Ano Letivo 2026
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
            Cursos & Programas Tech_Nova
          </h1>
          <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
            Programas intensivos com aulas EAD ao vivo, projetos práticos para o portfólio e suporte diário.
          </p>
        </div>

        <div className="bg-[#1D1D1B] text-[#FDFCFB] text-xs px-4 py-2 flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="font-medium">Idade mínima recomendada: 14 anos</span>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TECH_NOVA_COURSES.map((course) => (
          <div
            key={course.id}
            className="bg-[#FDFCFB] border border-[#E5E2DE] p-6 flex flex-col justify-between space-y-6 hover:border-[#1D1D1B] transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 border border-emerald-200">
                  {course.category}
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] font-mono text-[#9A9792]">
                  {course.level}
                </span>
              </div>

              <h2 className="text-2xl font-serif italic text-[#1D1D1B]">
                {course.title}
              </h2>

              <p className="text-xs text-[#1D1D1B] leading-relaxed">
                {course.description}
              </p>

              {/* Metadata Badges */}
              <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-y border-[#E5E2DE] py-3 bg-[#F9F8F6] px-3">
                <div className="flex items-center gap-2 text-[#1D1D1B]">
                  <Clock className="w-3.5 h-3.5 text-[#9A9792]" />
                  <span><strong>Carga Horária:</strong> {course.workload}</span>
                </div>
                <div className="flex items-center gap-2 text-[#1D1D1B]">
                  <Calendar className="w-3.5 h-3.5 text-[#9A9792]" />
                  <span><strong>Duração:</strong> {course.duration}</span>
                </div>
              </div>

              {/* Target Audience */}
              <div className="text-xs space-y-1">
                <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#9A9792] block">
                  Público-Alvo:
                </span>
                <p className="text-[#1D1D1B] italic">{course.targetAudience}</p>
              </div>

              {/* Key Highlights */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#9A9792] block">
                  Destaques do Conteúdo:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {course.keyHighlights.map((hl) => (
                    <div key={hl} className="flex items-center gap-1.5 text-[#1D1D1B]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E5E2DE] flex items-center justify-between">
              <button
                onClick={() => onAskInChat(`Gostaria de saber mais sobre o curso de ${course.title} e tirar dúvidas do FAQ.`)}
                className="text-xs uppercase tracking-[0.15em] font-semibold text-[#1D1D1B] hover:underline flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Tirar Dúvidas sobre este curso</span>
              </button>

              <button
                onClick={() => onAskInChat(`Quais são as formas de pagamento e como faço a matrícula no curso de ${course.title}?`)}
                className="bg-[#1D1D1B] text-[#FDFCFB] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#333] transition-all flex items-center gap-1"
              >
                <span>Inscrição</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
