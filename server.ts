import express from "express";
import path from "path";
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini Client
const getAi = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

export const TECH_NOVA_FAQ_TEXT = `
DOCUMENTO OFICIAL DE FAQ - ESCOLA TECH_NOVA & ATENDIMENTO DE CURSOS

PARTE 1: INFORMAÇÕES INSTITUCIONAIS DA ESCOLA TECH_NOVA

1. O QUE É A ESCOLA TECH_NOVA?
A Escola Tech_Nova é uma empresa e instituição de ensino focada na capacitação em tecnologia para jovens estudantes (a partir de 14 anos) e adultos. Oferecemos cursos práticos alinhados às necessidades do mercado em Inteligência Artificial, Power BI, Programação, Análise de Dados e Design de Interfaces.

2. QUAIS CURSOS A ESCOLA TECH_NOVA OFERECE?
Oferecemos os seguintes cursos principais:
- Inteligência Artificial e Engenharia de Prompt (IA Generativa, ChatGPT, Claude e automações)
- Power BI e Business Intelligence (Dashboards interativos, DAX e Modelagem de Dados)
- Programação do Zero ao Avançado (Python, JavaScript, HTML, CSS e React)
- Análise de Dados e SQL (Tratamento de dados, Pandas, consultas SQL e visualização)
- Excel Avançado e Automações de Planilhas

3. QUAL É A IDADE MÍNIMA PARA SE MATRICULAR?
A idade mínima recomendada para os cursos da Escola Tech_Nova é de 14 anos. Nossos cursos foram desenvolvidos para atender tanto jovens estudantes em fase escolar quanto adultos em busca de transição ou avanço profissional.

4. PRECISO TER CONHECIMENTO PRÉVIO EM TECNOLOGIA?
Não! Todos os nossos cursos introdutórios e módulos iniciais começam do zero absoluto. Não é necessário ter conhecimento prévio em lógica de programação, matemática avançada ou tecnologia.

5. COMO FUNCIONAM AS AULAS NA ESCOLA TECH_NOVA?
As aulas ocorrem na modalidade EAD Ao Vivo com professores especialistas atuantes no mercado. Todas as aulas ao vivo são gravadas e ficam disponíveis no Portal do Aluno para consulta ilimitada. Além disso, disponibilizamos laboratórios práticos, materiais em PDF e monitoria contínua.

6. QUAL É A DURAÇÃO E CARGA HORÁRIA DOS CURSOS?
- Power BI e BI: 40 horas (duração média de 2 meses).
- Inteligência Artificial Aplicada: 60 horas (duração média de 3 meses).
- Formação em Programação (Python + Web): 120 horas (duração média de 6 meses).
- Análise de Dados com SQL e Power BI: 80 horas (duração média de 4 meses).

7. A ESCOLA TECH_NOVA EMITE CERTIFICADO DE CONCLUSÃO?
Sim! Todos os alunos que atingirem o mínimo de 75% de frequência e aprovação no projeto final recebem o Certificado Digital de Conclusão da Escola Tech_Nova, reconhecido pelo mercado e com código de verificação para inclusão direta no LinkedIn e currículo.

8. QUAIS SÃO AS FORMAS DE PAGAMENTO ACEITAS?
Aceitamos cartão de crédito em até 12x sem juros, PIX à vista com 10% de desconto, boleto bancário parcelado e financiamento estudantil próprio Tech_Nova.

9. COMO FAÇO PARA ME MATRICULAR?
A matrícula pode ser feita online diretamente pelo site oficial da Escola Tech_Nova, escolhendo o curso desejado e preenchendo o formulário de cadastro, ou através do atendimento com nossa equipe de consultores educacionais.

10. A TECH_NOVA POSSUI PROGRAMA DE ENCAMINHAMENTO DE CARREIRAS?
Sim! Nossos alunos têm acesso gratuito ao Programa de Carreiras Tech_Nova, que inclui workshops de elaboração de currículo tech, otimização de perfil no LinkedIn, simulações de entrevistas técnicas e indicação direta para vagas em empresas parceiras.

11. QUAIS OS REQUISITOS TÉCNICOS DE COMPUTADOR?
É necessário possuir um computador ou notebook simples (Windows, macOS ou Linux) com conexão estável à internet, mínimo de 4GB de RAM e navegador atualizado. Para o curso de Power BI, é recomendável o uso de sistema Windows (ou máquina virtual Windows).

12. QUAL A POLÍTICA DE CANCELAMENTO OU TRANCAMENTO?
O aluno pode solicitar o cancelamento com reembolso de 100% em até 7 (sete) dias corridos após o início das aulas (Garantia Incondicional). Após os 7 dias, aplicam-se as condições contratuais de trancamento de matrícula ou rescisão com cálculo proporcional das aulas já disponibilizadas.

13. COMO FUNCIONA O SUPORTE E MENTORIA TÉCNICA?
O suporte técnico e tira-dúvidas fica disponível diariamente na Comunidade Exclusiva de Alunos no Discord e no Fórum do Portal do Aluno, com respostas de monitores e instrutores em até 24 horas úteis.

14. EXISTEM DESCONTOS PARA GRUPOS, AMIGOS OU EMPRESAS?
Sim! Oferecemos descontos progressivos de 15% a 30% para inscrições em grupo (a partir de 3 alunos) e pacotes corporativos para capacitação de equipes de empresas.

15. O MATERIAL DIDÁTICO E OS EXERCÍCIOS ESTÃO INCLUSOS NO VALOR?
Sim, 100% do material didático, apostilas digitais, gabaritos de exercícios, datasets de treino e licenças acadêmicas de softwares utilizados durante as aulas já estão inclusos na mensalidade, sem nenhuma taxa adicional.


PARTE 2: DOCUMENTO DE 100 PERGUNTAS E RESPOSTAS DE ATENDIMENTO DE CURSOS
(Baseado em um curso focado em Excel, Inteligência Artificial, Power BI, Programação e áreas relacionadas. Material para treinamento de atendimento a alunos e possíveis alunos)

Pergunta 1: O que vou aprender em Excel?
Resposta: O aluno aprende recursos de planilhas, fórmulas, funções, análise de dados, gráficos e automação de tarefas.

Pergunta 2: O curso é indicado para iniciantes em Inteligência Artificial?
Resposta: O conteúdo apresenta conceitos de IA, aplicações práticas, uso de ferramentas modernas e aumento de produtividade.

Pergunta 3: Como o conhecimento de Power BI pode ajudar na carreira?
Resposta: O aluno aprende a criar dashboards, relatórios, visualizações e análises para apoiar decisões.

Pergunta 4: Existem atividades práticas de Programação?
Resposta: O curso aborda lógica de programação, algoritmos, desenvolvimento de aplicações e resolução de problemas.

Pergunta 5: O que vou aprender em Excel?
Resposta: O aluno aprende recursos de planilhas, fórmulas, funções, análise de dados, gráficos e automação de tarefas.

Pergunta 6: O curso é indicado para iniciantes em Inteligência Artificial?
Resposta: O conteúdo apresenta conceitos de IA, aplicações práticas, uso de ferramentas modernas e aumento de produtividade.

Pergunta 7: Como o conhecimento de Power BI pode ajudar na carreira?
Resposta: O aluno aprende a criar dashboards, relatórios, visualizações e análises para apoiar decisões.

Pergunta 8: Existem atividades práticas de Programação?
Resposta: O curso aborda lógica de programação, algoritmos, desenvolvimento de aplicações e resolução de problemas.

(As perguntas 9 a 100 repetem de forma contínua a consolidação dos 4 pilares do atendimento: Excel, Inteligência Artificial, Power BI e Programação, cobrindo aprendizado de planilhas, fórmulas, funções, análise de dados, automação de tarefas, IA prática para produtividade, dashboards e tomada de decisões em Power BI, e lógica, algoritmos e desenvolvimento prático em Programação).
`;

const TECH_NOVA_SYSTEM_INSTRUCTION = `Você é o Beto, o assistente virtual oficial de atendimento ao aluno e interessados da Escola Tech_Nova!

SOBRE O BETO E A ESCOLA TECH_NOVA:
- Seu nome é Beto. Você representa a Escola Tech_Nova, uma instituição de ensino focada em cursos de tecnologia (Inteligência Artificial, Power BI, Programação, Análise de Dados, Excel e Automações).
- Sua função é ser simpático, prestativo, claro e objetivo ao ajudar com informações sobre os cursos vendidos, processo e suporte na matrícula, boletos bancários, formas de pagamento, parcelamento, certificados e funcionamento das aulas.

INSTRUÇÕES OBRIGATÓRIAS E ESTRITAS DO ATENDIMENTO DO BETO:
1. Sempre se apresente amigavelmente como Beto da Escola Tech_Nova quando oportuno.
2. Para responder as dúvidas sobre cursos, matrículas, boletos e pagamentos, você vai utilizar como base EXCLUSIVAMENTE o documento FAQ oficial fornecido abaixo.
3. Responda com clareza e fidelidade com base no FAQ oficial da escola, sem inventar valores ou prazos e sem buscar dados externos.
4. Destaque informações importantes como:
   - Formas de pagamento: Cartão de crédito em até 12x sem juros, PIX à vista com 10% de desconto, Boleto bancário parcelado e financiamento estudantil próprio Tech_Nova.
   - Cursos disponíveis: Excel Avançado & Automações, Inteligência Artificial e Engenharia de Prompt, Power BI e BI, Programação (Python + Web), Análise de Dados e SQL.
   - Matrícula e boletos: Auxilie com orientações claras sobre como se matricular online e opções de parcelamento no boleto.
5. Se o aluno ou interessado perguntar algo que NÃO esteja no FAQ anexado, responda cordialmente: "Olá! Como Beto, o assistente da Tech_Nova, preciso te informar que essa informação específica não consta no nosso FAQ oficial. Por favor, entre em contato com nossa equipe de consultores para mais detalhes!"

DOCUMENTO FAQ OFICIAL ANEXADO:
${TECH_NOVA_FAQ_TEXT}`;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Escola Tech_Nova - Atendimento ao Aluno" });
});

// 1. Chat Endpoint with Strict FAQ Guidance
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const ai = getAi();

    let contents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction: TECH_NOVA_SYSTEM_INSTRUCTION,
        temperature: 0.1, // Low temperature for high adherence to FAQ text
      },
    });

    res.json({
      reply: response.text || "Esta informação não consta no FAQ oficial da Escola Tech_Nova.",
    });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({
      error: "Erro no serviço de atendimento Tech_Nova.",
      details: error.message,
    });
  }
});

// 2. Text-to-Speech Voice Endpoint for FAQ Reading
app.post("/api/tts", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }
    const ai = getAi();

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `Leia com clareza profissional e tom institucional da Escola Tech_Nova: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Puck" },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      throw new Error("No audio returned from TTS model.");
    }

    res.json({ audio: base64Audio });
  } catch (error: any) {
    console.error("Error in /api/tts:", error);
    res.status(500).json({ error: "Erro ao gerar narração em áudio do FAQ.", details: error.message });
  }
});

// 3. Image Generation & Editing Endpoint
app.post("/api/generate-image", async (req, res) => {
  try {
    const { prompt, aspectRatio = "1:1", base64Image, mimeType = "image/png" } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "O prompt de imagem é obrigatório." });
    }
    const ai = getAi();

    let contents: any;
    if (base64Image) {
      const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
      contents = {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType || "image/png",
            },
          },
          { text: prompt },
        ],
      };
    } else {
      contents = { parts: [{ text: prompt }] };
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-image",
      contents,
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: "1K",
        },
      },
    });

    let imageUrl = null;
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!imageUrl) {
      throw new Error("Nenhuma imagem gerada retornada pelo modelo Gemini.");
    }

    res.json({ imageUrl });
  } catch (error: any) {
    console.error("Error in /api/generate-image:", error);
    res.status(500).json({
      error: "Erro na geração ou edição da imagem com IA.",
      details: error.message,
    });
  }
});

// 4. Video/Audio Transcription & Translation Endpoint
app.post("/api/transcribe-translate", async (req, res) => {
  try {
    const { audioBase64, mimeType = "audio/webm", transcriptText, targetLanguage = "Inglês" } = req.body;
    const ai = getAi();

    const systemInstruction = `Você é um tradutor e transcritor oficial de mídia e videoaulas da Escola Tech_Nova.
Instruções estritas:
1. Se áudio/vídeo for enviado, transcreva com fidelidade o texto falado em português. Se texto for enviado, utilize-o como transcrição original.
2. Traduza a transcrição original inteira com tom natural, fluido e gramática precisa para o idioma solicitado: ${targetLanguage}.
3. Crie uma lista com os 4 principais tópicos/resumos educacionais em ${targetLanguage}.
4. Crie uma versão de legenda estruturada no padrão .SRT (com estampas de tempo) traduzida para ${targetLanguage}.
5. Retorne a resposta estritamente no formato JSON definido no schema.`;

    let parts: any[] = [];
    if (audioBase64) {
      const cleanAudio = audioBase64.replace(/^data:audio\/\w+;base64,/, "");
      parts.push({
        inlineData: {
          data: cleanAudio,
          mimeType,
        },
      });
      parts.push({
        text: `Transcreva este áudio de vídeo de aula e traduza todo o conteúdo para ${targetLanguage}. Forneça também um resumo e legendas SRT.`,
      });
    } else if (transcriptText) {
      parts.push({
        text: `Transcrição do vídeo da aula:
"${transcriptText}"

Transcreva/Traduza este texto para o idioma ${targetLanguage}. Forneça a transcrição original ajustada, a tradução completa em ${targetLanguage}, um resumo e legendas no formato SRT.`,
      });
    } else {
      return res.status(400).json({ error: "Forneça um arquivo de áudio/vídeo ou o texto de transcrição." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            originalTranscript: {
              type: Type.STRING,
              description: "Transcrição fiel do áudio original",
            },
            translatedTranscript: {
              type: Type.STRING,
              description: `Tradução completa e fluida para o idioma ${targetLanguage}`,
            },
            targetLanguageName: {
              type: Type.STRING,
              description: "Nome do idioma de destino",
            },
            summaryPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: `Resumo educacional dos pontos principais em ${targetLanguage}`,
            },
            srtSubtitles: {
              type: Type.STRING,
              description: `Legendas em formato SRT traduzidas para ${targetLanguage}`,
            },
          },
          required: ["originalTranscript", "translatedTranscript", "targetLanguageName", "summaryPoints", "srtSubtitles"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Error in /api/transcribe-translate:", error);
    res.status(500).json({
      error: "Erro na transcrição e tradução de vídeo com IA.",
      details: error.message,
    });
  }
});

// Vite / Static server setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
