import React from 'react';
import { Heart, MessageCircle, UserPlus, Check } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  isDarkMode: boolean;
  onMarkAllAsRead: () => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  isDarkMode,
  onMarkAllAsRead,
}) => {
  return (
    <div className={`w-full max-w-lg mx-auto border md:rounded-2xl overflow-hidden p-4 space-y-4 transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <h2 className="font-bold text-lg">Notificações</h2>
        <button
          onClick={onMarkAllAsRead}
          className="text-xs text-blue-500 font-semibold hover:underline"
        >
          Marcar como lidas
        </button>
      </div>

      <div className="space-y-3 divide-y divide-zinc-800/40">
        {notifications.map((n) => (
          <div key={n.id} className="pt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={n.user.avatar}
                  alt={n.user.username}
                  className="w-11 h-11 rounded-full object-cover"
                />
                {!n.isRead && (
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-black" />
                )}
              </div>

              <div className="text-xs leading-relaxed">
                <span className="font-semibold mr-1">{n.user.username}</span>
                {n.type === 'like' && 'curtiu sua publicação.'}
                {n.type === 'comment' && `comentou: "${n.commentText || '...'}"`}
                {n.type === 'follow' && 'começou a seguir você.'}
                {n.type === 'tag' && 'mencionou você em um comentário.'}
                <span className="text-zinc-500 text-[10px] ml-2">{n.time}</span>
              </div>
            </div>

            {n.postImageUrl ? (
              <img
                src={n.postImageUrl}
                alt="Post preview"
                className="w-10 h-10 rounded-md object-cover border border-zinc-800"
              />
            ) : (
              <button className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-lg transition-colors">
                Seguir
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
