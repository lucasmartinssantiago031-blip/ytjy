import React from 'react';
import { Heart, Send, PlusSquare, Moon, Sun } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadDmsCount: number;
  unreadNotificationsCount: number;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenCreateModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  setActiveTab,
  unreadDmsCount,
  unreadNotificationsCount,
  isDarkMode,
  setIsDarkMode,
  onOpenCreateModal,
}) => {
  return (
    <header className={`sticky top-0 z-30 w-full border-b transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    } md:hidden`}>
      <div className="flex items-center justify-between px-4 py-2.5 max-w-lg mx-auto">
        {/* Instagram Brand Logo */}
        <button 
          onClick={() => setActiveTab('home')} 
          className="flex items-center gap-1.5 focus:outline-none"
        >
          <span className="insta-logo text-3xl font-bold tracking-tight select-none">
            Instagram
          </span>
        </button>

        {/* Top Header Actions */}
        <div className="flex items-center gap-4">
          {/* Create Post Icon */}
          <button
            onClick={onOpenCreateModal}
            className="p-1 rounded-full hover:opacity-70 transition-opacity"
            title="Criar publicação"
          >
            <PlusSquare className="w-6 h-6 stroke-[1.8]" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1 rounded-full hover:opacity-70 transition-opacity"
            title={isDarkMode ? "Modo Claro" : "Modo Escuro"}
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6 stroke-[1.8] text-amber-400" />
            ) : (
              <Moon className="w-6 h-6 stroke-[1.8] text-zinc-800" />
            )}
          </button>

          {/* Notifications Heart */}
          <button
            onClick={() => setActiveTab('notifications')}
            className="relative p-1 rounded-full hover:opacity-70 transition-opacity"
            title="Notificações"
          >
            <Heart className="w-6 h-6 stroke-[1.8]" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-black" />
            )}
          </button>

          {/* Direct Messages Icon */}
          <button
            onClick={() => setActiveTab('dms')}
            className="relative p-1 rounded-full hover:opacity-70 transition-opacity"
            title="Mensagens Diretas"
          >
            <Send className="w-6 h-6 stroke-[1.8] -rotate-12" />
            {unreadDmsCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center ring-2 ring-black">
                {unreadDmsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
