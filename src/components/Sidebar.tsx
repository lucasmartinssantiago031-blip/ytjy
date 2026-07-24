import React from 'react';
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, User, Moon, Sun, Instagram } from 'lucide-react';
import { ActiveTab, UserProfile } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentUser: UserProfile;
  unreadDmsCount: number;
  unreadNotificationsCount: number;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenCreateModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  unreadDmsCount,
  unreadNotificationsCount,
  isDarkMode,
  setIsDarkMode,
  onOpenCreateModal,
}) => {
  const navItems = [
    { id: 'home', label: 'Página inicial', icon: Home },
    { id: 'search', label: 'Pesquisa', icon: Search },
    { id: 'explore', label: 'Explorar', icon: Compass },
    { id: 'reels', label: 'Reels', icon: Film },
    { id: 'dms', label: 'Mensagens', icon: MessageCircle, badge: unreadDmsCount },
    { id: 'notifications', label: 'Notificações', icon: Heart, badge: unreadNotificationsCount },
  ];

  return (
    <aside className={`hidden md:flex flex-col fixed left-0 top-0 h-screen w-16 lg:w-64 border-r px-3 py-6 z-40 transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      {/* Brand Logo */}
      <div className="px-3 mb-8">
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 focus:outline-none"
        >
          <Instagram className="w-7 h-7 lg:hidden text-rose-500" />
          <span className="hidden lg:block insta-logo text-3xl font-bold tracking-wide select-none">
            Instagram
          </span>
        </button>
      </div>

      {/* Main Navigation Menu */}
      <nav className="flex-1 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as ActiveTab)}
              className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-150 ${
                isActive
                  ? isDarkMode
                    ? 'bg-zinc-900 font-bold text-white'
                    : 'bg-zinc-100 font-bold text-black'
                  : 'hover:bg-zinc-800/20 opacity-80 hover:opacity-100'
              }`}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="hidden lg:block text-base tracking-tight">{item.label}</span>
            </button>
          );
        })}

        {/* Create Post Action */}
        <button
          onClick={onOpenCreateModal}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-zinc-800/20 opacity-80 hover:opacity-100 transition-all duration-150 text-left"
        >
          <PlusSquare className="w-6 h-6 stroke-[1.8]" />
          <span className="hidden lg:block text-base font-medium">Criar</span>
        </button>

        {/* Profile Nav Item */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-150 ${
            activeTab === 'profile'
              ? isDarkMode
                ? 'bg-zinc-900 font-bold text-white'
                : 'bg-zinc-100 font-bold text-black'
              : 'hover:bg-zinc-800/20 opacity-80 hover:opacity-100'
          }`}
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className={`w-6 h-6 rounded-full object-cover ring-2 ${
              activeTab === 'profile' ? 'ring-rose-500 ring-offset-1' : 'ring-transparent'
            }`}
          />
          <span className="hidden lg:block text-base tracking-tight">Perfil</span>
        </button>
      </nav>

      {/* Footer / Settings & Theme Toggle */}
      <div className="pt-4 border-t border-zinc-800/40 space-y-1">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-xl hover:bg-zinc-800/20 transition-all duration-150 text-left"
        >
          {isDarkMode ? (
            <Sun className="w-6 h-6 text-amber-400 stroke-[1.8]" />
          ) : (
            <Moon className="w-6 h-6 text-zinc-800 stroke-[1.8]" />
          )}
          <span className="hidden lg:block text-sm font-medium">
            {isDarkMode ? 'Modo Claro' : 'Modo Escuro'}
          </span>
        </button>
      </div>
    </aside>
  );
};
