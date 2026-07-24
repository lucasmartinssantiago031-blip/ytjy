/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { StoriesBar } from './components/StoriesBar';
import { StoryViewerModal } from './components/StoryViewerModal';
import { PostCard } from './components/PostCard';
import { CreatePostModal } from './components/CreatePostModal';
import { ReelsView } from './components/ReelsView';
import { ExploreView } from './components/ExploreView';
import { DirectMessagesView } from './components/DirectMessagesView';
import { NotificationsView } from './components/NotificationsView';
import { ProfileView } from './components/ProfileView';
import { CommentsModal } from './components/CommentsModal';

import {
  CURRENT_USER,
  INITIAL_STORIES,
  INITIAL_POSTS,
  INITIAL_REELS,
  INITIAL_CONVERSATIONS,
  INITIAL_NOTIFICATIONS,
} from './data/initialData';

import {
  UserProfile,
  Post,
  UserStory,
  ReelItem,
  Conversation,
  NotificationItem,
  ActiveTab,
} from './types';

export default function App() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Active Tab state
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // Application Data States (persisted in localStorage)
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('insta_current_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  const [stories, setStories] = useState<UserStory[]>(() => {
    const saved = localStorage.getItem('insta_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('insta_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [reels, setReels] = useState<ReelItem[]>(() => {
    const saved = localStorage.getItem('insta_reels');
    return saved ? JSON.parse(saved) : INITIAL_REELS;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem('insta_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('insta_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Modal States
  const [activeStory, setActiveStory] = useState<UserStory | null>(null);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState<boolean>(false);
  const [commentsPost, setCommentsPost] = useState<Post | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('insta_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('insta_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('insta_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('insta_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('insta_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Handlers
  const handleLikeToggle = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likesCount: post.likesCount + (isLiked ? 1 : -1),
          };
        }
        return post;
      })
    );
  };

  const handleSaveToggle = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return { ...post, isSaved: !post.isSaved };
        }
        return post;
      })
    );
  };

  const handleAddComment = (postId: string, text: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newComment = {
            id: `comm_${Date.now()}`,
            username: currentUser.username,
            userAvatar: currentUser.avatar,
            text,
            createdAt: 'AGORA',
            likesCount: 0,
          };
          return {
            ...post,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );
  };

  const handleCreatePost = (newPost: Post) => {
    setPosts([newPost, ...posts]);
    setCurrentUser((prev) => ({ ...prev, postsCount: prev.postsCount + 1 }));
  };

  const handleReelLikeToggle = (reelId: string) => {
    setReels((prev) =>
      prev.map((r) => {
        if (r.id === reelId) {
          const isLiked = !r.isLiked;
          return { ...r, isLiked, likesCount: r.likesCount + (isLiked ? 1 : -1) };
        }
        return r;
      })
    );
  };

  const handleSendMessage = (conversationId: string, text: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const newMsg = {
            id: `msg_${Date.now()}`,
            senderId: 'currentUser',
            text,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          return {
            ...c,
            lastMessage: text,
            updatedAt: 'Agora',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  const handleReceiveAiReply = (conversationId: string, aiText: string) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const newMsg = {
            id: `msg_${Date.now()}`,
            senderId: c.friend.id,
            text: aiText,
            createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          return {
            ...c,
            lastMessage: aiText,
            updatedAt: 'Agora',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  const handleSendStoryReply = (storyUserUsername: string, text: string) => {
    // Automatically find conversation or create story reply message in DMs!
    const existingConv = conversations.find((c) => c.friend.username === storyUserUsername);
    if (existingConv) {
      handleSendMessage(existingConv.id, `Respondeu ao seu story: "${text}"`);
    }
  };

  const handleSharePost = (post: Post) => {
    setActiveTab('dms');
  };

  const unreadDmsCount = conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      isDarkMode ? 'bg-black text-white' : 'bg-zinc-50 text-zinc-900'
    }`}>
      {/* Mobile Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        unreadDmsCount={unreadDmsCount}
        unreadNotificationsCount={unreadNotificationsCount}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenCreateModal={() => setIsCreatePostOpen(true)}
      />

      {/* Desktop Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        unreadDmsCount={unreadDmsCount}
        unreadNotificationsCount={unreadNotificationsCount}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenCreateModal={() => setIsCreatePostOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 md:ml-16 lg:ml-64 pb-16 md:pb-6">
        {/* Home Feed Tab */}
        {activeTab === 'home' && (
          <div className="w-full max-w-lg mx-auto py-2">
            {/* Horizontal Stories Bar */}
            <StoriesBar
              stories={stories}
              currentUser={currentUser}
              isDarkMode={isDarkMode}
              onSelectStory={(s) => {
                setActiveStory(s);
                // Mark story as read
                setStories((prev) =>
                  prev.map((st) => (st.id === s.id ? { ...st, hasUnread: false } : st))
                );
              }}
              onOpenCreateStoryModal={() => setIsCreatePostOpen(true)}
            />

            {/* Posts Feed */}
            <div className="mt-4 space-y-4">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  isDarkMode={isDarkMode}
                  onLikeToggle={handleLikeToggle}
                  onSaveToggle={handleSaveToggle}
                  onAddComment={handleAddComment}
                  onOpenCommentsModal={(p) => setCommentsPost(p)}
                  onSharePost={handleSharePost}
                />
              ))}
            </div>
          </div>
        )}

        {/* Explore / Search Tab */}
        {(activeTab === 'explore' || activeTab === 'search') && (
          <ExploreView isDarkMode={isDarkMode} />
        )}

        {/* Reels Tab */}
        {activeTab === 'reels' && (
          <ReelsView
            reels={reels}
            isDarkMode={isDarkMode}
            onLikeToggle={handleReelLikeToggle}
            onShareReel={() => setActiveTab('dms')}
          />
        )}

        {/* Direct Messages Tab */}
        {activeTab === 'dms' && (
          <DirectMessagesView
            conversations={conversations}
            currentUser={currentUser}
            isDarkMode={isDarkMode}
            onSendMessage={handleSendMessage}
            onReceiveAiReply={handleReceiveAiReply}
          />
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <NotificationsView
            notifications={notifications}
            isDarkMode={isDarkMode}
            onMarkAllAsRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
            }
          />
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <ProfileView
            currentUser={currentUser}
            posts={posts}
            isDarkMode={isDarkMode}
            onUpdateProfile={(updated) => setCurrentUser(updated)}
            onOpenPostDetail={(p) => setCommentsPost(p)}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        isDarkMode={isDarkMode}
        onOpenCreateModal={() => setIsCreatePostOpen(true)}
      />

      {/* Modals */}
      {activeStory && (
        <StoryViewerModal
          story={activeStory}
          onClose={() => setActiveStory(null)}
          onSendReply={handleSendStoryReply}
        />
      )}

      {isCreatePostOpen && (
        <CreatePostModal
          currentUser={currentUser}
          isDarkMode={isDarkMode}
          onClose={() => setIsCreatePostOpen(false)}
          onCreatePost={handleCreatePost}
        />
      )}

      {commentsPost && (
        <CommentsModal
          post={commentsPost}
          currentUser={currentUser}
          isDarkMode={isDarkMode}
          onClose={() => setCommentsPost(null)}
          onAddComment={handleAddComment}
        />
      )}
    </div>
  );
}
