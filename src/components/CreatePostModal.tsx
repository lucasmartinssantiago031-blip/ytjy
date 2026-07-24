import React, { useState, useRef } from 'react';
import { X, Sparkles, Image as ImageIcon, Camera, MapPin, Music, Loader2, ArrowLeft } from 'lucide-react';
import { Post, UserProfile } from '../types';

interface CreatePostModalProps {
  currentUser: UserProfile;
  isDarkMode: boolean;
  onClose: () => void;
  onCreatePost: (newPost: Post) => void;
}

const PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1080&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1080&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1080&q=80',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1080&q=80',
];

const FILTERS = [
  { id: 'filter-normal', label: 'Normal' },
  { id: 'filter-clarendon', label: 'Clarendon' },
  { id: 'filter-juno', label: 'Juno' },
  { id: 'filter-lark', label: 'Lark' },
  { id: 'filter-valencia', label: 'Valencia' },
  { id: 'filter-moon', label: 'Moon' },
  { id: 'filter-vintage', label: 'Vintage' },
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  currentUser,
  isDarkMode,
  onClose,
  onCreatePost,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>(PRESET_PHOTOS[0]);
  const [selectedFilter, setSelectedFilter] = useState<string>('filter-normal');
  const [caption, setCaption] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [isGeneratingAiCaption, setIsGeneratingAiCaption] = useState<boolean>(false);
  const [step, setStep] = useState<'select' | 'edit'>('select');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setSelectedImage(reader.result);
          setStep('edit');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateAiCaption = async () => {
    setIsGeneratingAiCaption(true);
    try {
      const response = await fetch('/api/generate-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: caption || 'Foto especial tirada hoje, momento único e bonito',
          mood: 'engajado e descontraído',
          language: 'pt-BR',
        }),
      });

      const data = await response.json();
      if (data.caption) {
        setCaption(data.caption);
      }
    } catch (err) {
      console.error('Error generating AI caption', err);
      setCaption('Momento incrível capturado com sucesso! ✨ #Instagram #FotoDoDia');
    } finally {
      setIsGeneratingAiCaption(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedImage) return;

    const newPost: Post = {
      id: `post_${Date.now()}`,
      user: currentUser,
      imageUrl: selectedImage,
      caption: caption || 'Publicação enviada do Instagram Web ✨',
      location: location || undefined,
      likesCount: 0,
      isLiked: false,
      isSaved: false,
      comments: [],
      createdAt: 'AGORA',
      filter: selectedFilter,
    };

    onCreatePost(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className={`w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] transition-colors duration-200 ${
        isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'
      }`}>
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
          {step === 'edit' ? (
            <button
              onClick={() => setStep('select')}
              className="text-zinc-400 hover:text-white flex items-center gap-1 text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" /> Voltar
            </button>
          ) : (
            <div className="w-12" />
          )}

          <h2 className="text-base font-semibold">Criar nova publicação</h2>

          {step === 'edit' ? (
            <button
              onClick={handleSubmit}
              className="text-blue-500 hover:text-blue-400 font-semibold text-sm"
            >
              Compartilhar
            </button>
          ) : (
            <button onClick={onClose} className="text-zinc-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto">
          {step === 'select' ? (
            <div className="p-6 flex flex-col items-center justify-center space-y-6 text-center min-h-[350px]">
              <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center text-rose-500">
                <ImageIcon className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Arraste fotos ou escolha uma imagem</h3>
                <p className="text-sm text-zinc-400 mt-1">
                  Selecione do seu dispositivo ou use uma imagem pronta
                </p>
              </div>

              {/* Upload Button */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm rounded-xl transition-colors"
              >
                Selecionar do computador
              </button>

              {/* Preset Sample Photos Grid */}
              <div className="w-full pt-4 border-t border-zinc-800">
                <span className="text-xs text-zinc-400 font-medium block mb-3">
                  Ou escolha uma das fotos de exemplo abaixo:
                </span>
                <div className="flex gap-2 justify-center overflow-x-auto p-1">
                  {PRESET_PHOTOS.map((imgUrl, i) => (
                    <img
                      key={i}
                      src={imgUrl}
                      alt="Preset option"
                      onClick={() => {
                        setSelectedImage(imgUrl);
                        setStep('edit');
                      }}
                      className="w-16 h-16 rounded-lg object-cover cursor-pointer hover:ring-2 hover:ring-rose-500 transition-all"
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 h-full">
              {/* Image Preview with Filter */}
              <div className="relative aspect-square bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={selectedImage}
                  alt="Post preview"
                  className={`w-full h-full object-cover ${selectedFilter}`}
                />
              </div>

              {/* Post Details & Filters Form */}
              <div className="p-4 flex flex-col justify-between space-y-4">
                {/* User Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.username}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-semibold">{currentUser.username}</span>
                </div>

                {/* Caption Input with Gemini AI generator */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Legenda
                    </label>
                    <button
                      type="button"
                      onClick={handleGenerateAiCaption}
                      disabled={isGeneratingAiCaption}
                      className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 font-medium bg-purple-950/40 border border-purple-800/50 px-2.5 py-1 rounded-full transition-colors disabled:opacity-50"
                    >
                      {isGeneratingAiCaption ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      )}
                      IA Gerar Legenda
                    </button>
                  </div>

                  <textarea
                    rows={4}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Escreva uma legenda ou use a IA..."
                    className="w-full bg-zinc-800/60 border border-zinc-700/80 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none placeholder-zinc-500"
                  />
                </div>

                {/* Filter Selector */}
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
                    Filtros do Instagram
                  </label>
                  <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
                    {FILTERS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setSelectedFilter(f.id)}
                        className={`flex flex-col items-center gap-1 min-w-[60px] p-1 rounded-lg transition-all ${
                          selectedFilter === f.id ? 'ring-2 ring-blue-500 bg-blue-500/10' : 'hover:opacity-80'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-md overflow-hidden bg-zinc-800">
                          <img
                            src={selectedImage}
                            alt={f.label}
                            className={`w-full h-full object-cover ${f.id}`}
                          />
                        </div>
                        <span className="text-[11px] font-medium">{f.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Input */}
                <div className="flex items-center gap-2 bg-zinc-800/50 px-3 py-2 rounded-xl border border-zinc-700/60">
                  <MapPin className="w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    placeholder="Adicionar localização..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="flex-1 bg-transparent text-xs focus:outline-none placeholder-zinc-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
