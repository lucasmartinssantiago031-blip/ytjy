import React, { useState, useEffect } from 'react';
import { X, Heart, Send, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { UserStory } from '../types';

interface StoryViewerModalProps {
  story: UserStory;
  onClose: () => void;
  onSendReply: (storyUserUsername: string, text: string) => void;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  story,
  onClose,
  onSendReply,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [isLiked, setIsLiked] = useState(false);

  const currentItem = story.items[currentIndex] || story.items[0];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < story.items.length - 1) {
            setCurrentIndex((idx) => idx + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 2; // ~5 seconds total duration per story frame
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, story.items.length, onClose]);

  const handleNext = () => {
    if (currentIndex < story.items.length - 1) {
      setCurrentIndex((idx) => idx + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((idx) => idx - 1);
      setProgress(0);
    }
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onSendReply(story.user.username, replyText);
    setReplyText('');
    setIsPaused(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center backdrop-blur-md">
      {/* Close button top right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-white hover:opacity-80 p-2"
        title="Fechar"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Story Container Frame */}
      <div className="relative w-full max-w-sm h-[88vh] bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between select-none">
        {/* Story Top Header Bar & Progress Indicators */}
        <div className="absolute top-0 left-0 right-0 z-20 p-3 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
          {/* Progress Bars */}
          <div className="flex gap-1 mb-2">
            {story.items.map((_, idx) => (
              <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-100 ease-linear"
                  style={{
                    width:
                      idx < currentIndex
                        ? '100%'
                        : idx === currentIndex
                        ? `${progress}%`
                        : '0%',
                  }}
                />
              </div>
            ))}
          </div>

          {/* User Info & Time */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={story.user.avatar}
                alt={story.user.username}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white/50"
              />
              <span className="text-white text-sm font-semibold drop-shadow-md">
                {story.user.username}
              </span>
              <span className="text-zinc-300 text-xs drop-shadow-md">
                {currentItem.createdAt}
              </span>
            </div>

            <button
              onClick={() => setIsPaused(!isPaused)}
              className="text-white p-1 hover:opacity-80"
            >
              {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Story Image / Media Content */}
        <div
          className="relative flex-1 bg-black flex items-center justify-center cursor-pointer"
          onMouseDown={() => setIsPaused(true)}
          onMouseUp={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <img
            src={currentItem.mediaUrl}
            alt="Story media"
            className="w-full h-full object-cover"
          />

          {currentItem.caption && (
            <div className="absolute bottom-20 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-xl text-center text-white text-sm font-medium border border-white/10">
              {currentItem.caption}
            </div>
          )}

          {/* Touch/Click navigation overlay zones */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-16 bottom-20 w-1/3 flex items-center justify-start pl-2 text-white/20 hover:text-white/80 transition-colors"
          >
            {currentIndex > 0 && <ChevronLeft className="w-8 h-8" />}
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-16 bottom-20 w-1/3 flex items-center justify-end pr-2 text-white/20 hover:text-white/80 transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        {/* Story Bottom Reply Bar */}
        <div className="relative z-20 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
          <form onSubmit={handleReplySubmit} className="flex items-center gap-2">
            <input
              type="text"
              placeholder={`Enviar mensagem para ${story.user.username}...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              className="flex-1 bg-zinc-800/80 border border-zinc-700 text-white placeholder-zinc-400 text-sm px-4 py-2.5 rounded-full focus:outline-none focus:border-white/50"
            />
            
            <button
              type="button"
              onClick={() => setIsLiked(!isLiked)}
              className="p-2 text-white hover:scale-110 transition-transform"
            >
              <Heart
                className={`w-6 h-6 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-white'}`}
              />
            </button>

            {replyText.trim() && (
              <button
                type="submit"
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
