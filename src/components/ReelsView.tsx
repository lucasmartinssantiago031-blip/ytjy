import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, Music, Volume2, VolumeX, Play } from 'lucide-react';
import { ReelItem } from '../types';

interface ReelsViewProps {
  reels: ReelItem[];
  isDarkMode: boolean;
  onLikeToggle: (reelId: string) => void;
  onShareReel: (reel: ReelItem) => void;
}

export const ReelsView: React.FC<ReelsViewProps> = ({
  reels,
  isDarkMode,
  onLikeToggle,
  onShareReel,
}) => {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showHeartAnim, setShowHeartAnim] = useState(false);

  const currentReel = reels[activeReelIndex] || reels[0];

  const handleDoubleTap = () => {
    setShowHeartAnim(true);
    if (!currentReel.isLiked) {
      onLikeToggle(currentReel.id);
    }
    setTimeout(() => {
      setShowHeartAnim(false);
    }, 900);
  };

  return (
    <div className="w-full max-w-sm mx-auto h-[calc(100vh-100px)] md:h-[82vh] flex items-center justify-center p-2">
      <div className="relative w-full h-full bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between border border-zinc-800 select-none">
        {/* Video Player Area */}
        <div
          className="relative w-full h-full bg-black cursor-pointer flex items-center justify-center"
          onClick={() => setIsPlaying(!isPlaying)}
          onDoubleClick={handleDoubleTap}
        >
          <video
            src={currentReel.videoUrl}
            poster={currentReel.posterUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
          />

          {!isPlaying && (
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="p-4 bg-black/60 rounded-full text-white">
                <Play className="w-10 h-10 fill-white" />
              </div>
            </div>
          )}

          {/* Double Tap Heart Animation Overlay */}
          {showHeartAnim && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-ping">
              <Heart className="w-24 h-24 fill-rose-500 text-rose-500 drop-shadow-2xl" />
            </div>
          )}

          {/* Sound Mute Toggle Button Top Right */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted(!isMuted);
            }}
            className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-black/80 transition-colors z-20"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>

        {/* Right Sidebar Action Bar */}
        <div className="absolute right-3 bottom-16 z-20 flex flex-col items-center gap-6">
          {/* Like Action */}
          <div className="flex flex-col items-center gap-1">
            <button
              onClick={() => onLikeToggle(currentReel.id)}
              className="p-2.5 bg-black/40 backdrop-blur-md rounded-full hover:scale-110 active:scale-95 transition-all text-white"
            >
              <Heart
                className={`w-7 h-7 ${
                  currentReel.isLiked ? 'fill-rose-500 text-rose-500' : 'text-white'
                }`}
              />
            </button>
            <span className="text-white text-xs font-semibold drop-shadow-md">
              {(currentReel.likesCount + (currentReel.isLiked ? 1 : 0)).toLocaleString('pt-BR')}
            </span>
          </div>

          {/* Comments Action */}
          <div className="flex flex-col items-center gap-1">
            <button className="p-2.5 bg-black/40 backdrop-blur-md rounded-full hover:scale-110 transition-all text-white">
              <MessageCircle className="w-7 h-7" />
            </button>
            <span className="text-white text-xs font-semibold drop-shadow-md">
              {currentReel.commentsCount}
            </span>
          </div>

          {/* Share Action */}
          <button
            onClick={() => onShareReel(currentReel)}
            className="p-2.5 bg-black/40 backdrop-blur-md rounded-full hover:scale-110 transition-all text-white"
          >
            <Send className="w-6 h-6 -rotate-12" />
          </button>

          {/* User Avatar spinning disc animation */}
          <div className="w-9 h-9 rounded-full ring-2 ring-white/60 overflow-hidden animate-spin-slow">
            <img
              src={currentReel.user.avatar}
              alt={currentReel.user.username}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Bottom Information Overlay */}
        <div className="absolute bottom-0 left-0 right-16 p-4 z-20 bg-gradient-to-t from-black via-black/60 to-transparent">
          {/* User Profile */}
          <div className="flex items-center gap-2 mb-2">
            <img
              src={currentReel.user.avatar}
              alt={currentReel.user.username}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-rose-500"
            />
            <span className="text-white font-semibold text-sm drop-shadow-md">
              {currentReel.user.username}
            </span>
            <button className="px-2.5 py-1 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/30">
              Seguir
            </button>
          </div>

          {/* Caption */}
          <p className="text-white text-xs leading-relaxed line-clamp-2 drop-shadow-md mb-2">
            {currentReel.caption}
          </p>

          {/* Audio Track */}
          <div className="flex items-center gap-2 text-white/80 text-xs font-medium">
            <Music className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span className="truncate">{currentReel.audioTitle}</span>
          </div>
        </div>

        {/* Reels Switch Navigation Dots / Controls */}
        <div className="absolute top-4 left-4 z-20 flex gap-1">
          {reels.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveReelIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                activeReelIndex === idx ? 'w-6 bg-rose-500' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
