import React from 'react';
import { Home, Compass, Film, PlusSquare, User } from 'lucide-react';
import { ActiveTab, UserProfile } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentUser: UserProfile;
  isDarkMode: boolean;
  onOpenCreateModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  isDarkMode,
  onOpenCreateModal,
}) => {
  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-30 border-t md:hidden transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      <div className="flex items-center justify-around h-12 max-w-lg mx-auto">
        {/* Home */}
        <button
          onClick={() => setActiveTab('home')}
          className="p-2 flex items-center justify-center focus:outline-none"
          title="Início"
        >
          <Home className={`w-6 h-6 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-[1.8] opacity-75'}`} />
        </button>

        {/* Explore */}
        <button
          onClick={() => setActiveTab('explore')}
          className="p-2 flex items-center justify-center focus:outline-none"
          title="Explorar"
        >
          <Compass className={`w-6 h-6 ${activeTab === 'explore' ? 'stroke-[2.5]' : 'stroke-[1.8] opacity-75'}`} />
        </button>

        {/* Create Post */}
        <button
          onClick={onOpenCreateModal}
          className="p-2 flex items-center justify-center focus:outline-none"
          title="Novo Post"
        >
          <PlusSquare className="w-6 h-6 stroke-[1.8]" />
        </button>

        {/* Reels */}
        <button
          onClick={() => setActiveTab('reels')}
          className="p-2 flex items-center justify-center focus:outline-none"
          title="Reels"
        >
          <Film className={`w-6 h-6 ${activeTab === 'reels' ? 'stroke-[2.5]' : 'stroke-[1.8] opacity-75'}`} />
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className="p-2 flex items-center justify-center focus:outline-none"
          title="Perfil"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className={`w-6 h-6 rounded-full object-cover ring-2 ${
              activeTab === 'profile' ? 'ring-rose-500 ring-offset-1' : 'ring-transparent opacity-80'
            }`}
          />
        </button>
      </div>
    </nav>
  );
};
