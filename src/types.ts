export interface FAQItem {
  id: string;
  category: 'Cursos' | 'Matrículas e Valores' | 'Aulas e Metodologia' | 'Certificados e Carreiras' | 'Suporte e Requisitos';
  question: string;
  answer: string;
  keywords: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  matchedFAQId?: string;
  isAudioPlaying?: boolean;
}

export interface TechNovaCourse {
  id: string;
  title: string;
  category: string;
  workload: string;
  duration: string;
  level: string;
  targetAudience: string;
  description: string;
  keyHighlights: string[];
}

export interface StudentProfileOption {
  id: string;
  label: string;
  subtitle: string;
  recommendedCourseIds: string[];
  relevantFAQIds: string[];
}
