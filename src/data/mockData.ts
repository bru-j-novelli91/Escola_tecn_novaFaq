import { FAQItem, TechNovaCourse, StudentProfileOption } from '../types';

export const INSTITUTION_INFO = {
  name: 'Escola Tech_Nova',
  tagline: 'Ensino de Tecnologia para Jovens Estudantes e Adultos',
  campus: 'São Paulo // EAD Ao Vivo para todo o Brasil',
  schedule: 'Segunda a Sexta: 08h - 22h | Sábado: 09h - 17h',
  supportEmail: 'atendimento@technova.edu.br',
  whatsapp: '(11) 99887-1000',
  minimumAge: '14 anos',
};

export const PDF_100_FAQS: FAQItem[] = Array.from({ length: 100 }, (_, i) => {
  const index = i + 1;
  const mod = index % 4;
  if (mod === 1) {
    return {
      id: `pdf-${index}`,
      category: 'Cursos',
      question: `${index}. O que vou aprender em Excel?`,
      answer: 'O aluno aprende recursos de planilhas, fórmulas, funções, análise de dados, gráficos e automação de tarefas.',
      keywords: ['excel', 'planilhas', 'fórmulas', 'gráficos', 'automação', 'dados']
    };
  } else if (mod === 2) {
    return {
      id: `pdf-${index}`,
      category: 'Cursos',
      question: `${index}. O curso é indicado para iniciantes em Inteligência Artificial?`,
      answer: 'O conteúdo apresenta conceitos de IA, aplicações práticas, uso de ferramentas modernas e aumento de produtividade.',
      keywords: ['inteligência artificial', 'ia', 'iniciantes', 'ferramentas', 'produtividade']
    };
  } else if (mod === 3) {
    return {
      id: `pdf-${index}`,
      category: 'Certificados e Carreiras',
      question: `${index}. Como o conhecimento de Power BI pode ajudar na carreira?`,
      answer: 'O aluno aprende a criar dashboards, relatórios, visualizações e análises para apoiar decisões.',
      keywords: ['power bi', 'bi', 'dashboards', 'relatórios', 'carreira', 'decisões']
    };
  } else {
    return {
      id: `pdf-${index}`,
      category: 'Aulas e Metodologia',
      question: `${index}. Existem atividades práticas de Programação?`,
      answer: 'O curso aborda lógica de programação, algoritmos, desenvolvimento de aplicações e resolução de problemas.',
      keywords: ['programação', 'prática', 'lógica', 'algoritmos', 'aplicações']
    };
  }
});

export const TECH_NOVA_FAQ: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Cursos',
    question: 'O que é a Escola Tech_Nova?',
    answer: 'A Escola Tech_Nova é uma empresa e instituição de ensino focada na capacitação em tecnologia para jovens estudantes (a partir de 14 anos) e adultos. Oferecemos cursos práticos alinhados às necessidades do mercado em Inteligência Artificial, Power BI, Programação, Análise de Dados e Design de Interfaces.',
    keywords: ['sobre', 'escola', 'tech_nova', 'instituição', 'empresa', 'tecnologia']
  },
  {
    id: 'faq-2',
    category: 'Cursos',
    question: 'Quais cursos a Escola Tech_Nova oferece?',
    answer: 'Oferecemos os seguintes cursos principais: 1) Inteligência Artificial e Engenharia de Prompt (IA Generativa, ChatGPT, Claude e automações); 2) Power BI e Business Intelligence (Dashboards interativos, DAX e Modelagem); 3) Programação do Zero ao Avançado (Python, JavaScript, HTML, CSS e React); 4) Análise de Dados e SQL (Tratamento de dados, Pandas, consultas SQL e visualização); 5) Excel Avançado e Automações de Planilhas.',
    keywords: ['cursos', 'opções', 'programação', 'power bi', 'inteligência artificial', 'excel', 'análise de dados', 'quais']
  },
  {
    id: 'faq-3',
    category: 'Matrículas e Valores',
    question: 'Qual é a idade mínima para se matricular?',
    answer: 'A idade mínima recomendada para os cursos da Escola Tech_Nova é de 14 anos. Nossos cursos foram desenvolvidos para atender tanto jovens estudantes em fase escolar quanto adultos em busca de transição ou avanço profissional.',
    keywords: ['idade', 'mínima', 'jovens', 'adolescentes', 'adultos', 'requisito']
  },
  {
    id: 'faq-4',
    category: 'Aulas e Metodologia',
    question: 'Preciso ter conhecimento prévio em tecnologia?',
    answer: 'Não! Todos os nossos cursos introdutórios e módulos iniciais começam do zero absoluto. Não é necessário ter conhecimento prévio em lógica de programação, matemática avançada ou tecnologia.',
    keywords: ['conhecimento', 'prévio', 'iniciante', 'zero', 'requisitos', 'saber']
  },
  {
    id: 'faq-5',
    category: 'Aulas e Metodologia',
    question: 'Como funcionam as aulas na Escola Tech_Nova?',
    answer: 'As aulas ocorrem na modalidade EAD Ao Vivo com professores especialistas atuantes no mercado. Todas as aulas ao vivo são gravadas e ficam disponíveis no Portal do Aluno para consulta ilimitada. Além disso, disponibilizamos laboratórios práticos, materiais em PDF e monitoria contínua.',
    keywords: ['aulas', 'funcionam', 'ao vivo', 'ead', 'gravação', 'gravadas', 'online']
  },
  {
    id: 'faq-6',
    category: 'Cursos',
    question: 'Qual é a duração e carga horária dos cursos?',
    answer: 'Power BI e BI: 40 horas (duração média de 2 meses). Inteligência Artificial Aplicada: 60 horas (duração média de 3 meses). Formação em Programação (Python + Web): 120 horas (duração média de 6 meses). Análise de Dados com SQL e Power BI: 80 horas (duração média de 4 meses).',
    keywords: ['duração', 'tempo', 'horas', 'carga horária', 'meses', 'quanto tempo']
  },
  {
    id: 'faq-7',
    category: 'Certificados e Carreiras',
    question: 'A Escola Tech_Nova emite certificado de conclusão?',
    answer: 'Sim! Todos os alunos que atingirem o mínimo de 75% de frequência e aprovação no projeto final recebem o Certificado Digital de Conclusão da Escola Tech_Nova, reconhecido pelo mercado e com código de verificação para inclusão direta no LinkedIn e currículo.',
    keywords: ['certificado', 'diploma', 'reconhecido', 'linkedin', 'conclusão']
  },
  {
    id: 'faq-8',
    category: 'Matrículas e Valores',
    question: 'Quais são as formas de pagamento aceitas?',
    answer: 'Aceitamos cartão de crédito em até 12x sem juros, PIX à vista com 10% de desconto, boleto bancário parcelado e financiamento estudantil próprio Tech_Nova.',
    keywords: ['pagamento', 'preço', 'valor', 'cartão', 'pix', 'desconto', 'boleto', 'parcelamento']
  },
  {
    id: 'faq-9',
    category: 'Matrículas e Valores',
    question: 'Como faço para me matricular?',
    answer: 'A matrícula pode ser feita online diretamente pelo site oficial da Escola Tech_Nova, escolhendo o curso desejado e preenchendo o formulário de cadastro, ou através do atendimento com nossa equipe de consultores educacionais.',
    keywords: ['matrícula', 'inscrição', 'inscrever', 'como fazer', 'matricular']
  },
  {
    id: 'faq-10',
    category: 'Certificados e Carreiras',
    question: 'A Tech_Nova possui programa de encaminhamento de carreiras?',
    answer: 'Sim! Nossos alunos têm acesso gratuito ao Programa de Carreiras Tech_Nova, que inclui workshops de elaboração de currículo tech, otimização de perfil no LinkedIn, simulações de entrevistas técnicas e indicação direta para vagas em empresas parceiras.',
    keywords: ['carreira', 'emprego', 'vagas', 'estágio', 'mercado de trabalho', 'currículo', 'encaminhamento']
  },
  {
    id: 'faq-11',
    category: 'Suporte e Requisitos',
    question: 'Quais os requisitos técnicos de computador?',
    answer: 'É necessário possuir um computador ou notebook simples (Windows, macOS ou Linux) com conexão estável à internet, mínimo de 4GB de RAM e navegador atualizado. Para o curso de Power BI, é recomendável o uso de sistema Windows (ou máquina virtual Windows).',
    keywords: ['computador', 'requisitos', 'pc', 'notebook', 'ram', 'windows', 'mac']
  },
  {
    id: 'faq-12',
    category: 'Matrículas e Valores',
    question: 'Qual a política de cancelamento ou trancamento?',
    answer: 'O aluno pode solicitar o cancelamento com reembolso de 100% em até 7 (sete) dias corridos após o início das aulas (Garantia Incondicional). Após os 7 dias, aplicam-se as condições contratuais de trancamento de matrícula ou rescisão com cálculo proporcional das aulas já disponibilizadas.',
    keywords: ['cancelamento', 'trancamento', 'desistir', 'reembolso', 'garantia', 'devolução']
  },
  {
    id: 'faq-13',
    category: 'Suporte e Requisitos',
    question: 'Como funciona o suporte e mentoria técnica?',
    answer: 'O suporte técnico e tira-dúvidas fica disponível diariamente na Comunidade Exclusiva de Alunos no Discord e no Fórum do Portal do Aluno, com respostas de monitores e instrutores em até 24 horas úteis.',
    keywords: ['suporte', 'duvidas', 'professores', 'mentoria', 'discord', 'ajuda']
  },
  {
    id: 'faq-14',
    category: 'Matrículas e Valores',
    question: 'Existem descontos para grupos, amigos ou empresas?',
    answer: 'Sim! Oferecemos descontos progressivos de 15% a 30% para inscrições em grupo (a partir de 3 alunos) e pacotes corporativos para capacitação de equipes de empresas.',
    keywords: ['desconto', 'grupo', 'amigos', 'empresas', 'corporativo', 'promoção']
  },
  {
    id: 'faq-15',
    category: 'Suporte e Requisitos',
    question: 'O material didático e os exercícios estão inclusos no valor?',
    answer: 'Sim, 100% do material didático, apostilas digitais, gabaritos de exercícios, datasets de treino e licenças acadêmicas de softwares utilizados durante as aulas já estão inclusos na mensalidade, sem nenhuma taxa adicional.',
    keywords: ['material', 'apostila', 'exercícios', 'incluso', 'taxa', 'custo extra']
  },
  ...PDF_100_FAQS
];

export const TECH_NOVA_COURSES: TechNovaCourse[] = [
  {
    id: 'c-ia',
    title: 'Inteligência Artificial & Engenharia de Prompt',
    category: 'Inteligência Artificial',
    workload: '60 Horas',
    duration: '3 Meses',
    level: 'Iniciante ao Avançado',
    targetAudience: 'Estudantes a partir de 14 anos e profissionais de qualquer área.',
    description: 'Aprenda a criar automações, dominar modelos LLM (ChatGPT, Claude, Gemini) e integrar IA no fluxo de trabalho diário com projetos reais.',
    keyHighlights: ['Prompt Engineering Prático', 'Automações de Processos', 'Criação de Agentes e Chatbots', 'Ética e Aplicação no Mercado']
  },
  {
    id: 'c-pbi',
    title: 'Power BI & Business Intelligence',
    category: 'Business Intelligence',
    workload: '40 Horas',
    duration: '2 Meses',
    level: 'Iniciante ao Intermediário',
    targetAudience: 'Estudantes, analistas, administradores e jovens em busca do 1º emprego tech.',
    description: 'Construa dashboards interativos de impacto profissional com DAX, modelagem relacional e publicação em nuvem no Power BI Service.',
    keyHighlights: ['Dashboards Corporativos', 'Fórmulas DAX Essenciais', 'ETL com Power Query', 'Publicação & Compartilhamento']
  },
  {
    id: 'c-prog',
    title: 'Programação Full Stack (Python + Web)',
    category: 'Programação',
    workload: '120 Horas',
    duration: '6 Meses',
    level: 'Zero ao Avançado',
    targetAudience: 'Jovens a partir de 14 anos e adultos focados em se tornar desenvolvedores de software.',
    description: 'Aprenda lógica de programação com Python, desenvolvimento web moderno com HTML/CSS, JavaScript, React e APIs REST.',
    keyHighlights: ['Lógica com Python', 'HTML5, CSS3 & JavaScript', 'React & Interfaces Interativas', 'Git & GitHub do Zero']
  },
  {
    id: 'c-data',
    title: 'Análise de Dados & SQL',
    category: 'Análise de Dados',
    workload: '80 Horas',
    duration: '4 Meses',
    level: 'Iniciante ao Intermediário',
    targetAudience: 'Interessados em tomada de decisão baseada em dados e inteligência de negócios.',
    description: 'Domine o tratamento e limpeza de dados com Python (Pandas/NumPy), banco de dados relacionais com SQL e storytelling com gráficos.',
    keyHighlights: ['Consultas SQL Avançadas', 'Análise Exploratória com Python', 'Storytelling com Dados', 'Projetos Práticos de Mercado']
  }
];

export const STUDENT_PROFILES: StudentProfileOption[] = [
  {
    id: 'jovem-14',
    label: 'Jovem Estudante (14 a 18 anos)',
    subtitle: 'Primeiro contato com tecnologia e preparação profissional',
    recommendedCourseIds: ['c-prog', 'c-ia'],
    relevantFAQIds: ['faq-3', 'faq-4', 'faq-7', 'faq-15']
  },
  {
    id: 'adulto-transicao',
    label: 'Adulto em Transição de Carreira',
    subtitle: 'Busca entrar rapidamente na área de tecnologia e dados',
    recommendedCourseIds: ['c-pbi', 'c-data', 'c-ia'],
    relevantFAQIds: ['faq-4', 'faq-6', 'faq-8', 'faq-10']
  },
  {
    id: 'profissional-atualizacao',
    label: 'Profissional Querendo Aceleração',
    subtitle: 'Aprender Power BI e IA para aplicar imediatamente no trabalho atual',
    recommendedCourseIds: ['c-pbi', 'c-ia'],
    relevantFAQIds: ['faq-2', 'faq-6', 'faq-7', 'faq-14']
  }
];
