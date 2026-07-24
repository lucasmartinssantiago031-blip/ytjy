import React from 'react';
import { Plus } from 'lucide-react';
import { UserStory, UserProfile } from '../types';

interface StoriesBarProps {
  stories: UserStory[];
  currentUser: UserProfile;
  isDarkMode: boolean;
  onSelectStory: (story: UserStory) => void;
  onOpenCreateStoryModal: () => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({
  stories,
  currentUser,
  isDarkMode,
  onSelectStory,
  onOpenCreateStoryModal,
}) => {
  return (
    <div className={`w-full py-3 px-2 border-b overflow-x-auto no-scrollbar transition-colors duration-200 ${
      isDarkMode ? 'border-zinc-800/80 bg-black/60' : 'border-zinc-200 bg-white'
    }`}>
      <div className="flex items-center gap-4 min-w-max px-2">
        {/* Current User Story Item */}
        <div className="flex flex-col items-center gap-1 cursor-pointer group">
          <div className="relative" onClick={onOpenCreateStoryModal}>
            <img
              src={currentUser.avatar}
              alt={currentUser.username}
              className="w-16 h-16 rounded-full object-cover p-0.5 border border-zinc-700/50 group-hover:scale-105 transition-transform duration-200"
            />
            <button className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1 ring-2 ring-black hover:bg-blue-600 transition-colors">
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          </div>
          <span className="text-[11px] font-medium tracking-tight truncate max-w-[70px]">
            Seu story
          </span>
        </div>

        {/* Friends Stories */}
        {stories
          .filter((s) => s.user.id !== currentUser.id)
          .map((story) => (
            <div
              key={story.id}
              onClick={() => onSelectStory(story)}
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div
                className={`p-[2.5px] rounded-full transition-transform duration-200 group-hover:scale-105 ${
                  story.hasUnread
                    ? 'insta-gradient-ring'
                    : 'bg-zinc-600/40'
                }`}
              >
                <div className={`p-[2px] rounded-full ${isDarkMode ? 'bg-black' : 'bg-white'}`}>
                  <img
                    src={story.user.avatar}
                    alt={story.user.username}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                </div>
              </div>
              <span className="text-[11px] font-medium tracking-tight truncate max-w-[70px]">
                {story.user.username}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};
