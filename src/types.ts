export interface UserProfile {
  id: string;
  username: string;
  name: string;
  avatar: string;
  bio: string;
  website?: string;
  isVerified?: boolean;
  followersCount: number;
  followingCount: number;
  postsCount: number;
  isFollowing?: boolean;
}

export interface Comment {
  id: string;
  username: string;
  userAvatar: string;
  text: string;
  createdAt: string;
  likesCount: number;
  isLiked?: boolean;
}

export interface Post {
  id: string;
  user: UserProfile;
  imageUrl: string;
  imageUrls?: string[];
  caption: string;
  location?: string;
  likesCount: number;
  isLiked: boolean;
  isSaved: boolean;
  comments: Comment[];
  createdAt: string;
  filter?: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
  isVideo?: boolean;
  videoUrl?: string;
  audioTrack?: string;
}

export interface StoryItem {
  id: string;
  mediaUrl: string;
  type: 'image' | 'video';
  createdAt: string;
  caption?: string;
}

export interface UserStory {
  id: string;
  user: UserProfile;
  hasUnread: boolean;
  items: StoryItem[];
}

export interface ReelItem {
  id: string;
  user: UserProfile;
  videoUrl: string;
  posterUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  audioTitle: string;
  isLiked: boolean;
  isSaved?: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string; // 'currentUser' or friend user id
  text: string;
  createdAt: string;
  mediaUrl?: string;
}

export interface Conversation {
  id: string;
  friend: UserProfile;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
  messages: ChatMessage[];
  note?: string;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'tag';
  user: UserProfile;
  postImageUrl?: string;
  commentText?: string;
  time: string;
  isRead: boolean;
}

export type ActiveTab = 'home' | 'search' | 'create' | 'reels' | 'profile' | 'dms' | 'notifications';
