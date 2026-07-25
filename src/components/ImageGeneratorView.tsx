import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Sparkles,
  Download,
  Loader2,
  Sliders,
  Wand2,
  Upload,
  RefreshCw,
  CheckCircle2,
  Maximize2,
  FileImage,
} from 'lucide-react';

interface ImageGeneratorViewProps {
  onAskInChat?: (question: string) => void;
}

const PRESET_PROMPTS = [
  {
    title: 'Selo de Certificação Tech_Nova',
    prompt: 'An elegant gold and dark obsidian metallic seal badge for Tech_Nova Academy Certification with crisp typography, premium luxury editorial style, 8k render',
    aspectRatio: '1:1',
  },
  {
    title: 'Banner Promocional - Inteligência Artificial',
    prompt: 'A sleek high-tech educational banner showing a futuristic AI workstation with glowing neural networks, pristine lighting, minimal luxury aesthetic',
    aspectRatio: '16:9',
  },
  {
    title: 'Capa de Módulo - Power BI & Dashboards',
    prompt: 'An impressive 3D graphic of interactive financial analytics dashboards floating on a clean glass tablet, professional editorial layout',
    aspectRatio: '16:9',
  },
  {
    title: 'Ilustração de Programação & Código',
    prompt: 'A modern developer laptop displaying glowing Python and React code with subtle ambient studio lighting, minimal aesthetic',
    aspectRatio: '4:3',
  },
  {
    title: 'Estudante Tech_Nova em Ação',
    prompt: 'A confident young professional student working on a modern laptop in a minimalist modern library, natural lighting, high realism',
    aspectRatio: '4:3',
  },
];

export const ImageGeneratorView: React.FC<ImageGeneratorViewProps> = () => {
  const [prompt, setPrompt] = useState(PRESET_PROMPTS[0].prompt);
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [loading, setLoading] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<Array<{ id: string; url: string; prompt: string; date: string }>>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [editImageBase64, setEditImageBase64] = useState<string | null>(null);
  const [editImageName, setEditImageName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('Por favor escolha uma imagem menor que 10MB.');
        return;
      }
      setEditImageName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          aspectRatio,
          base64Image: editImageBase64,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || 'Falha na geração de imagem');
      }

      if (data.imageUrl) {
        const newImg = {
          id: `img-${Date.now()}`,
          url: data.imageUrl,
          prompt: prompt,
          date: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        };
        setGeneratedImages((prev) => [newImg, ...prev]);
        setSelectedImage(data.imageUrl);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Ocorreu um erro ao gerar a imagem.');
    } finally {
      setLoading(false);
    }
  };

  const handleUseAsEditReference = (imgUrl: string) => {
    setEditImageBase64(imgUrl);
    setEditImageName('Imagem Gerada Anteriormente');
    setPrompt('Adicione um toque dourado e a legenda oficial Escola Tech_Nova no canto');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-[#E5E2DE] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold text-[#9A9792] block mb-1">
            Estúdio Criativo & Visual // Gemini Imagen 3
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-[#1D1D1B]">
            Gerador & Editor de Imagens Tech_Nova
          </h1>
          <p className="text-xs text-[#1D1D1B] font-serif italic mt-1">
            Crie e edite materiais visuais, capas de cursos, selos de certificados e artes promocionais com Inteligência Artificial.
          </p>
        </div>

        <div className="bg-[#F9F8F6] border border-[#E5E2DE] px-4 py-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#1D1D1B]">
          <Wand2 className="w-4 h-4 text-emerald-600" />
          <span>Geração & Edição em Alta Resolução</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Preset Buttons */}
          <div className="bg-[#F9F8F6] border border-[#E5E2DE] p-5 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#9A9792] block">
              Sugestões e Modelos de Prompts
            </span>
            <div className="space-y-2">
              {PRESET_PROMPTS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(preset.prompt);
                    setAspectRatio(preset.aspectRatio);
                  }}
                  className="w-full text-left p-3 bg-[#FDFCFB] border border-[#E5E2DE] hover:border-[#1D1D1B] transition-all text-xs space-y-1"
                >
                  <span className="font-serif italic font-semibold text-[#1D1D1B] block">
                    {preset.title}
                  </span>
                  <p className="text-[11px] text-[#9A9792] line-clamp-1">{preset.prompt}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Form & Upload Form */}
          <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-6 space-y-5">
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1D1D1B] block mb-2">
                Descreva a imagem que deseja criar ou alterar:
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                className="w-full bg-[#F9F8F6] border border-[#E5E2DE] p-3 text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B] resize-none"
                placeholder="Ex: Selo de certificado com letras douradas e fundo minimalista..."
              />
            </div>

            {/* Aspect Ratio Selector */}
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1D1D1B] block mb-2">
                Proporção da Imagem (Aspect Ratio):
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['1:1', '16:9', '4:3', '9:16'].map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-2 text-xs font-mono border text-center transition-all ${
                      aspectRatio === ratio
                        ? 'bg-[#1D1D1B] text-[#FDFCFB] border-[#1D1D1B]'
                        : 'bg-[#F9F8F6] text-[#1D1D1B] border-[#E5E2DE] hover:border-[#1D1D1B]'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Image Upload for Editing */}
            <div className="border-t border-[#E5E2DE] pt-4">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1D1D1B] block mb-2">
                Editar Imagem Existente (Opcional):
              </label>
              {editImageBase64 ? (
                <div className="bg-[#F9F8F6] p-3 border border-[#E5E2DE] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={editImageBase64} alt="Thumb" className="w-10 h-10 object-cover border border-[#E5E2DE]" referrerPolicy="no-referrer" />
                    <span className="text-xs font-semibold text-[#1D1D1B] truncate max-w-[180px]">
                      {editImageName || 'Imagem Carregada'}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setEditImageBase64(null);
                      setEditImageName(null);
                    }}
                    className="text-[10px] uppercase tracking-[0.1em] text-red-600 hover:underline font-semibold"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <label className="border border-dashed border-[#E5E2DE] hover:border-[#1D1D1B] p-4 text-center block cursor-pointer bg-[#F9F8F6] transition-all">
                  <Upload className="w-5 h-5 text-[#9A9792] mx-auto mb-1" />
                  <span className="text-xs text-[#1D1D1B] font-medium block">
                    Clique para carregar uma imagem e editá-la
                  </span>
                  <span className="text-[10px] text-[#9A9792] block mt-0.5">
                    PNG, JPG ou WEBM até 10MB
                  </span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              )}
            </div>

            {/* Error Display */}
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full bg-[#1D1D1B] text-[#FDFCFB] py-3.5 px-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#333] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FDFCFB]" />
                  <span>{editImageBase64 ? 'Editando Imagem com IA...' : 'Gerando Imagem com IA...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{editImageBase64 ? 'Aplicar Edição com IA' : 'Gerar Imagem Agora'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Display Gallery Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Preview Box */}
          <div className="bg-[#1D1D1B] text-[#FDFCFB] p-6 border border-[#1D1D1B] space-y-4">
            <div className="flex items-center justify-between border-b border-[#333] pb-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-emerald-400 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Visualização da Imagem</span>
              </span>
              {selectedImage && (
                <a
                  href={selectedImage}
                  download="Tech_Nova_IA_Imagem.png"
                  className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#FDFCFB] hover:text-emerald-400 flex items-center gap-1 bg-[#2A2A28] px-3 py-1 border border-[#444]"
                >
                  <Download className="w-3 h-3" />
                  <span>Baixar Imagem</span>
                </a>
              )}
            </div>

            {selectedImage ? (
              <div className="space-y-4">
                <div className="relative group overflow-hidden bg-[#0A0A0A] flex items-center justify-center min-h-[320px]">
                  <img
                    src={selectedImage}
                    alt="Imagem gerada"
                    className="max-h-[500px] w-auto object-contain mx-auto shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-[#E5E2DE] border-t border-[#333] pt-3">
                  <button
                    onClick={() => handleUseAsEditReference(selectedImage)}
                    className="text-[10px] uppercase tracking-[0.15em] font-semibold text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Usar esta Imagem como Referência para Edição</span>
                  </button>
                  <span className="text-[10px] font-mono text-[#9A9792]">Modelo Gemini Imagen 3</span>
                </div>
              </div>
            ) : (
              <div className="min-h-[380px] border border-dashed border-[#333] flex flex-col items-center justify-center text-center p-8 space-y-3">
                <div className="p-4 bg-[#2A2A28] rounded-full text-[#9A9792]">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <h3 className="font-serif italic text-lg text-[#FDFCFB]">
                  Nenhuma Imagem Gerada Ainda
                </h3>
                <p className="text-xs text-[#9A9792] max-w-md leading-relaxed">
                  Escolha um modelo de prompt à esquerda ou digite suas instruções para criar uma imagem institucional da Escola Tech_Nova.
                </p>
              </div>
            )}
          </div>

          {/* Recent Generations List */}
          {generatedImages.length > 0 && (
            <div className="bg-[#FDFCFB] border border-[#E5E2DE] p-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.15em] font-bold text-[#1D1D1B] flex items-center gap-2">
                <FileImage className="w-4 h-4 text-[#1D1D1B]" />
                Galeria de Artes Geradas ({generatedImages.length})
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {generatedImages.map((img) => (
                  <div
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className={`group cursor-pointer border overflow-hidden relative transition-all ${
                      selectedImage === img.url ? 'border-[#1D1D1B] ring-2 ring-[#1D1D1B]' : 'border-[#E5E2DE] hover:border-[#1D1D1B]'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.prompt}
                      className="w-full h-32 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-2 bg-[#F9F8F6] border-t border-[#E5E2DE] text-[10px] text-[#1D1D1B] truncate">
                      {img.prompt}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
