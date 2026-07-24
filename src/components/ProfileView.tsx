import React, { useState } from 'react';
import { Grid, Film, Bookmark, Settings, Check, X, Edit3, Heart, MessageCircle } from 'lucide-react';
import { UserProfile, Post } from '../types';

interface ProfileViewProps {
  currentUser: UserProfile;
  posts: Post[];
  isDarkMode: boolean;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  onOpenPostDetail: (post: Post) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  currentUser,
  posts,
  isDarkMode,
  onUpdateProfile,
  onOpenPostDetail,
}) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser.name);
  const [editBio, setEditBio] = useState(currentUser.bio);
  const [editWebsite, setEditWebsite] = useState(currentUser.website || '');
  const [editAvatar, setEditAvatar] = useState(currentUser.avatar);

  const myPosts = posts.filter((p) => p.user.id === currentUser.id);
  const savedPosts = posts.filter((p) => p.isSaved);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...currentUser,
      name: editName,
      bio: editBio,
      website: editWebsite,
      avatar: editAvatar,
    });
    setIsEditing(false);
  };

  const displayedPosts = activeTab === 'saved' ? savedPosts : myPosts;

  return (
    <div className={`w-full max-w-2xl mx-auto px-4 py-6 space-y-6 transition-colors duration-200 ${
      isDarkMode ? 'text-white' : 'text-zinc-900'
    }`}>
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10">
        {/* Profile Avatar */}
        <div className="relative group">
          <div className="p-1 rounded-full insta-gradient-ring">
            <img
              src={currentUser.avatar}
              alt={currentUser.username}
              className={`w-24 h-24 md:w-36 md:h-36 rounded-full object-cover ring-4 ${
                isDarkMode ? 'ring-black' : 'ring-white'
              }`}
            />
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="absolute bottom-1 right-1 p-2 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-transform hover:scale-110"
            title="Alterar Foto"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Info & Actions */}
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <h1 className="text-xl font-bold flex items-center gap-1.5">
              {currentUser.username}
              {currentUser.isVerified && (
                <span className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                  ✓
                </span>
              )}
            </h1>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(true)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isDarkMode
                    ? 'bg-zinc-800 hover:bg-zinc-700 text-white'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-900'
                }`}
              >
                Editar Perfil
              </button>
            </div>
          </div>

          {/* Counts Bar */}
          <div className="flex justify-around md:justify-start md:gap-8 border-y md:border-none py-2 md:py-0 border-zinc-800 text-sm">
            <div>
              <span className="font-bold">{myPosts.length}</span>{' '}
              <span className="text-zinc-400">publicações</span>
            </div>
            <div>
              <span className="font-bold">{currentUser.followersCount.toLocaleString('pt-BR')}</span>{' '}
              <span className="text-zinc-400">seguidores</span>
            </div>
            <div>
              <span className="font-bold">{currentUser.followingCount.toLocaleString('pt-BR')}</span>{' '}
              <span className="text-zinc-400">seguindo</span>
            </div>
          </div>

          {/* Bio Text & Links */}
          <div className="text-xs space-y-1">
            <span className="font-bold block text-sm">{currentUser.name}</span>
            <p className="whitespace-pre-line text-zinc-300 leading-relaxed">{currentUser.bio}</p>
            {currentUser.website && (
              <a
                href={currentUser.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 font-semibold hover:underline block"
              >
                {currentUser.website.replace('https://', '')}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Story Highlights */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 border-b border-zinc-800/40">
        {[
          { label: 'Viagens ✈️', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=200&q=80' },
          { label: 'Work 💻', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80' },
          { label: 'Café ☕', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=200&q=80' },
          { label: 'Fotos 📸', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=200&q=80' },
        ].map((hl, i) => (
          <div key={i} className="flex flex-col items-center gap-1 min-w-[65px]">
            <div className="p-0.5 rounded-full border-2 border-zinc-700">
              <img
                src={hl.img}
                alt={hl.label}
                className="w-14 h-14 rounded-full object-cover"
              />
            </div>
            <span className="text-[10px] text-zinc-400 font-medium truncate max-w-[65px]">
              {hl.label}
            </span>
          </div>
        ))}
      </div>

      {/* Profile Tabs Navigation */}
      <div className="flex justify-center border-t border-zinc-800 text-xs font-semibold uppercase tracking-wider">
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex items-center gap-2 py-3 px-6 border-t-2 transition-colors ${
            activeTab === 'posts' ? 'border-white text-white' : 'border-transparent text-zinc-500'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>Publicações</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex items-center gap-2 py-3 px-6 border-t-2 transition-colors ${
            activeTab === 'saved' ? 'border-white text-white' : 'border-transparent text-zinc-500'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Salvos</span>
        </button>
      </div>

      {/* Posts Grid Display */}
      {displayedPosts.length > 0 ? (
        <div className="grid grid-cols-3 gap-1 md:gap-3">
          {displayedPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => onOpenPostDetail(post)}
              className="relative group aspect-square bg-zinc-900 overflow-hidden rounded-md cursor-pointer"
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${post.filter || ''}`}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
                <div className="flex items-center gap-1">
                  <Heart className="w-5 h-5 fill-white" />
                  <span>{post.likesCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{post.comments.length}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-zinc-500 space-y-2">
          <Grid className="w-10 h-10 mx-auto opacity-40" />
          <p className="text-sm font-medium">Nenhuma publicação ainda nesta aba.</p>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden p-6 space-y-4 shadow-2xl ${
            isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'
          }`}>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="font-bold text-base">Editar Perfil</h3>
              <button onClick={() => setIsEditing(false)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 font-semibold mb-1">URL da Foto de Perfil</label>
                <input
                  type="text"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Nome</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 font-semibold mb-1">Website</label>
                <input
                  type="text"
                  value={editWebsite}
                  onChange={(e) => setEditWebsite(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-zinc-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
