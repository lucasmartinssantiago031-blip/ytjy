import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile, Check, Share2, Volume2, VolumeX } from 'lucide-react';
import { Post, Comment } from '../types';

interface PostCardProps {
  post: Post;
  isDarkMode: boolean;
  onLikeToggle: (postId: string) => void;
  onSaveToggle: (postId: string) => void;
  onAddComment: (postId: string, commentText: string) => void;
  onOpenCommentsModal: (post: Post) => void;
  onSharePost: (post: Post) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  isDarkMode,
  onLikeToggle,
  onSaveToggle,
  onAddComment,
  onOpenCommentsModal,
  onSharePost,
}) => {
  const [commentInput, setCommentInput] = useState('');
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Double tap handler on post image to trigger big heart animation & like
  const handleImageDoubleTap = () => {
    setShowHeartAnim(true);
    if (!post.isLiked) {
      onLikeToggle(post.id);
    }
    setTimeout(() => {
      setShowHeartAnim(false);
    }, 900);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(post.id, commentInput.trim());
    setCommentInput('');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => {
      setCopiedLink(false);
      setShowMenuModal(false);
    }, 1500);
  };

  return (
    <article className={`w-full max-w-lg mx-auto border-b md:border md:rounded-2xl mb-4 overflow-hidden transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="p-[2px] rounded-full insta-gradient-ring">
            <img
              src={post.user.avatar}
              alt={post.user.username}
              className={`w-9 h-9 rounded-full object-cover ring-2 ${
                isDarkMode ? 'ring-black' : 'ring-white'
              }`}
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold tracking-tight leading-none hover:opacity-80 cursor-pointer">
                {post.user.username}
              </span>
              {post.user.isVerified && (
                <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[9px] text-white font-bold">
                  ✓
                </span>
              )}
            </div>
            {post.location && (
              <span className="text-[11px] text-zinc-400 font-normal leading-tight">
                {post.location}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => setShowMenuModal(!showMenuModal)}
          className="p-1 text-zinc-400 hover:text-zinc-100 transition-colors"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Post Options Menu Modal */}
      {showMenuModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className={`w-full max-w-xs rounded-2xl overflow-hidden text-center divide-y ${
            isDarkMode ? 'bg-zinc-900 text-white divide-zinc-800' : 'bg-white text-zinc-900 divide-zinc-200'
          }`}>
            <button
              onClick={() => {
                onSharePost(post);
                setShowMenuModal(false);
              }}
              className="w-full py-3.5 text-sm font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              Compartilhar em DMs
            </button>
            <button
              onClick={handleCopyLink}
              className="w-full py-3.5 text-sm font-medium hover:bg-zinc-800/10 transition-colors flex items-center justify-center gap-2"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500 font-semibold">Link copiado!</span>
                </>
              ) : (
                'Copiar link da publicação'
              )}
            </button>
            <button
              onClick={() => setShowMenuModal(false)}
              className="w-full py-3.5 text-sm font-normal text-zinc-400 hover:bg-zinc-800/10"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Post Media Container with Double-tap animation */}
      <div
        className="relative w-full aspect-square bg-zinc-900 overflow-hidden cursor-pointer flex items-center justify-center"
        onDoubleClick={handleImageDoubleTap}
      >
        {post.isVideo && post.videoUrl ? (
          <video
            src={post.videoUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className={`w-full h-full object-cover ${post.filter || 'filter-normal'}`}
          />
        ) : (
          <img
            src={post.imageUrl}
            alt={post.caption}
            className={`w-full h-full object-cover transition-all ${post.filter || 'filter-normal'}`}
          />
        )}

        {/* Video Audio Mute Toggle */}
        {post.isVideo && (
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute bottom-3 right-3 p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-black/80 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}

        {/* Bursting Heart Animation Overlay on Double Tap */}
        {showHeartAnim && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-ping">
            <Heart className="w-24 h-24 fill-rose-500 text-rose-500 drop-shadow-2xl opacity-90 scale-125 transition-all duration-300" />
          </div>
        )}
      </div>

      {/* Action Buttons Bar */}
      <div className="flex items-center justify-between px-3 pt-3 pb-1">
        <div className="flex items-center gap-4">
          {/* Like Heart Button */}
          <button
            onClick={() => onLikeToggle(post.id)}
            className="hover:scale-110 transition-transform active:scale-95"
            title="Curtir"
          >
            <Heart
              className={`w-6 h-6 stroke-[1.8] ${
                post.isLiked ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
          </button>

          {/* Comment Button */}
          <button
            onClick={() => onOpenCommentsModal(post)}
            className="hover:scale-110 transition-transform opacity-90 hover:opacity-100"
            title="Comentar"
          >
            <MessageCircle className="w-6 h-6 stroke-[1.8]" />
          </button>

          {/* Share / Send Button */}
          <button
            onClick={() => onSharePost(post)}
            className="hover:scale-110 transition-transform opacity-90 hover:opacity-100"
            title="Compartilhar"
          >
            <Send className="w-6 h-6 stroke-[1.8] -rotate-12" />
          </button>
        </div>

        {/* Save Bookmark Button */}
        <button
          onClick={() => onSaveToggle(post.id)}
          className="hover:scale-110 transition-transform active:scale-95"
          title="Salvar"
        >
          <Bookmark
            className={`w-6 h-6 stroke-[1.8] ${
              post.isSaved ? 'fill-current text-white' : ''
            }`}
          />
        </button>
      </div>

      {/* Likes Counter */}
      <div className="px-3 py-1">
        <span className="text-sm font-semibold tracking-tight">
          {post.likesCount.toLocaleString('pt-BR')} curtidas
        </span>
      </div>

      {/* Caption & Hashtags */}
      <div className="px-3 py-1 text-sm leading-relaxed">
        <span className="font-semibold mr-2">{post.user.username}</span>
        <span className="whitespace-pre-line text-zinc-200">
          {post.caption}
        </span>
      </div>

      {/* Comments Preview */}
      {post.comments.length > 0 && (
        <div className="px-3 pt-1 text-sm space-y-1">
          {post.comments.length > 2 && (
            <button
              onClick={() => onOpenCommentsModal(post)}
              className="text-xs text-zinc-400 font-medium hover:underline block"
            >
              Ver todos os {post.comments.length} comentários
            </button>
          )}

          {post.comments.slice(-2).map((c) => (
            <div key={c.id} className="text-xs flex items-center justify-between">
              <div>
                <span className="font-semibold mr-1.5">{c.username}</span>
                <span className="text-zinc-300">{c.text}</span>
              </div>
              <Heart className="w-3 h-3 text-zinc-500 cursor-pointer hover:text-rose-500" />
            </div>
          ))}
        </div>
      )}

      {/* Timestamp */}
      <div className="px-3 py-1 text-[10px] text-zinc-500 font-medium uppercase tracking-wider">
        {post.createdAt}
      </div>

      {/* Quick Add Comment Form */}
      <form
        onSubmit={handleCommentSubmit}
        className="flex items-center px-3 py-2.5 border-t border-zinc-800/40 text-sm mt-1"
      >
        <input
          type="text"
          placeholder="Adicione um comentário..."
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
          className="flex-1 bg-transparent text-sm placeholder-zinc-500 focus:outline-none"
        />
        {commentInput.trim() ? (
          <button
            type="submit"
            className="text-blue-500 text-sm font-semibold hover:text-blue-400 ml-2"
          >
            Publicar
          </button>
        ) : (
          <button type="button" className="text-zinc-500 text-xs hover:text-zinc-300">
            <Smile className="w-4 h-4" />
          </button>
        )}
      </form>
    </article>
  );
};
