import React, { useState } from 'react';
import { Search, Heart, MessageCircle, X } from 'lucide-react';
import { EXPLORE_PRESETS } from '../data/initialData';

interface ExploreViewProps {
  isDarkMode: boolean;
}

const CATEGORIES = ['Para Você', 'Viagem', 'Estilo', 'Arquitetura', 'Comida', 'Tecnologia', 'Arte', 'Fotografia'];

export const ExploreView: React.FC<ExploreViewProps> = ({ isDarkMode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Para Você');
  const [selectedItem, setSelectedItem] = useState<typeof EXPLORE_PRESETS[0] | null>(null);

  const filteredItems = EXPLORE_PRESETS.filter((item) => {
    const matchesSearch = item.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.likes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'Para Você' || item.tag.toLowerCase() === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full max-w-2xl mx-auto px-2 py-3 space-y-4">
      {/* Search Bar Input */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
        <input
          type="text"
          placeholder="Pesquisar por tags, temas ou pessoas..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-colors focus:outline-none border ${
            isDarkMode
              ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500 focus:border-zinc-600'
              : 'bg-zinc-100 border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:border-zinc-300'
          }`}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-3 text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Pills Bar */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? isDarkMode
                  ? 'bg-white text-black'
                  : 'bg-black text-white'
                : isDarkMode
                ? 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Explore Grid View */}
      <div className="grid grid-cols-3 gap-1 md:gap-2">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className={`relative group aspect-square bg-zinc-900 overflow-hidden rounded-md cursor-pointer ${
              index % 5 === 2 ? 'row-span-2 col-span-1 h-full' : ''
            }`}
          >
            <img
              src={item.imageUrl}
              alt={item.tag}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            
            {/* Hover overlay stats */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
              <div className="flex items-center gap-1">
                <Heart className="w-5 h-5 fill-white" />
                <span>{item.likes}</span>
              </div>
            </div>

            <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-md rounded text-[10px] font-semibold text-white">
              #{item.tag}
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Modal on Click */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className={`relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${
            isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'
          }`}>
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 p-1.5 bg-black/60 text-white rounded-full hover:bg-black/80"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-square bg-black">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.tag}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 flex items-center justify-between">
              <span className="text-sm font-semibold">Categoria: #{selectedItem.tag}</span>
              <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                <Heart className="w-4 h-4 fill-rose-500" />
                <span>{selectedItem.likes} curtidas</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
