import React, { useState } from 'react';
import { X, Heart, Sparkles, Send, Loader2 } from 'lucide-react';
import { Post, Comment, UserProfile } from '../types';

interface CommentsModalProps {
  post: Post;
  currentUser: UserProfile;
  isDarkMode: boolean;
  onClose: () => void;
  onAddComment: (postId: string, commentText: string) => void;
}

export const CommentsModal: React.FC<CommentsModalProps> = ({
  post,
  currentUser,
  isDarkMode,
  onClose,
  onAddComment,
}) => {
  const [commentInput, setCommentInput] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onAddComment(post.id, commentInput.trim());
    setCommentInput('');
  };

  const handleGenerateAiComment = async () => {
    setIsGeneratingAi(true);
    try {
      const response = await fetch('/api/generate-ai-comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postCaption: post.caption,
          username: currentUser.username,
        }),
      });

      const data = await response.json();
      if (data.comment) {
        setCommentInput(data.comment);
      }
    } catch (err) {
      setCommentInput('Foto sensacional! 🔥👏');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] transition-colors duration-200 ${
        isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'
      }`}>
        {/* Header */}
        <div className="p-3 border-b border-zinc-800 flex items-center justify-between">
          <h3 className="font-bold text-sm">Comentários ({post.comments.length})</h3>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Post Caption Preview */}
        <div className="p-3 border-b border-zinc-800/60 flex items-start gap-3 bg-zinc-950/30">
          <img
            src={post.user.avatar}
            alt={post.user.username}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="text-xs leading-relaxed flex-1">
            <span className="font-bold mr-1.5">{post.user.username}</span>
            <span className="text-zinc-300">{post.caption}</span>
          </div>
        </div>

        {/* Comments List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {post.comments.length > 0 ? (
            post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start justify-between gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <img
                    src={comment.userAvatar}
                    alt={comment.username}
                    className="w-7 h-7 rounded-full object-cover"
                  />
                  <div>
                    <span className="font-bold mr-1.5">{comment.username}</span>
                    <span className="text-zinc-200">{comment.text}</span>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-zinc-500 font-medium">
                      <span>{comment.createdAt}</span>
                      <button className="hover:text-white">Responder</button>
                    </div>
                  </div>
                </div>

                <button className="p-1 text-zinc-500 hover:text-rose-500">
                  <Heart className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-zinc-500 text-xs">
              Seja o primeiro a comentar nesta publicação!
            </div>
          )}
        </div>

        {/* AI Suggest Comment & Input Form */}
        <div className="p-3 border-t border-zinc-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-zinc-400">Adicionar comentário</span>
            <button
              onClick={handleGenerateAiComment}
              disabled={isGeneratingAi}
              className="flex items-center gap-1 text-[11px] text-purple-400 hover:text-purple-300 font-medium bg-purple-950/40 border border-purple-800/40 px-2 py-0.5 rounded-full"
            >
              {isGeneratingAi ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Sparkles className="w-3 h-3 text-purple-400" />
              )}
              Sugerir com IA
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Digite seu comentário..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              className="flex-1 bg-zinc-800/80 border border-zinc-700/80 rounded-full px-4 py-2 text-xs focus:outline-none focus:border-zinc-500"
            />
            <button
              type="submit"
              disabled={!commentInput.trim()}
              className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
