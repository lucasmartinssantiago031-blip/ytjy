import React, { useState } from 'react';
import { Send, Search, Image, Heart, ArrowLeft, Loader2, Plus, Sparkles } from 'lucide-react';
import { Conversation, UserProfile, ChatMessage } from '../types';

interface DirectMessagesViewProps {
  conversations: Conversation[];
  currentUser: UserProfile;
  isDarkMode: boolean;
  onSendMessage: (conversationId: string, text: string) => void;
  onReceiveAiReply: (conversationId: string, aiText: string) => void;
}

export const DirectMessagesView: React.FC<DirectMessagesViewProps> = ({
  conversations,
  currentUser,
  isDarkMode,
  onSendMessage,
  onReceiveAiReply,
}) => {
  const [activeConvId, setActiveConvId] = useState<string | null>(conversations[0]?.id || null);
  const [inputText, setInputText] = useState('');
  const [isTypingAi, setIsTypingAi] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [myNote, setMyNote] = useState('Pensando no próximo projeto... 💭');
  const [editingNote, setEditingNote] = useState(false);

  const activeConv = conversations.find((c) => c.id === activeConvId);

  const filteredConvs = conversations.filter((c) =>
    c.friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConvId || !activeConv) return;

    const userMsg = inputText.trim();
    onSendMessage(activeConvId, userMsg);
    setInputText('');

    // Trigger AI Smart Reply from friend using Express Gemini Route
    setIsTypingAi(true);
    try {
      const response = await fetch('/api/chat-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            ...activeConv.messages.map((m) => ({
              sender: m.senderId === 'currentUser' ? currentUser.username : activeConv.friend.username,
              text: m.text,
            })),
            { sender: currentUser.username, text: userMsg },
          ],
          friendName: activeConv.friend.name,
          friendPersona: activeConv.friend.bio || 'Amigo descolado no Instagram',
        }),
      });

      const data = await response.json();
      if (data.reply) {
        setTimeout(() => {
          onReceiveAiReply(activeConvId, data.reply);
          setIsTypingAi(false);
        }, 800);
      } else {
        setIsTypingAi(false);
      }
    } catch (err) {
      console.error('Error fetching chat reply:', err);
      setIsTypingAi(false);
    }
  };

  return (
    <div className={`w-full max-w-4xl mx-auto h-[calc(100vh-110px)] md:h-[84vh] border md:rounded-2xl overflow-hidden flex transition-colors duration-200 ${
      isDarkMode ? 'bg-black border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'
    }`}>
      {/* Conversations List (Left Pane) */}
      <div className={`w-full md:w-80 border-r border-zinc-800 flex flex-col ${
        activeConvId && 'hidden md:flex'
      }`}>
        {/* Top Header */}
        <div className="p-4 border-b border-zinc-800/60 flex items-center justify-between">
          <span className="font-bold text-lg">{currentUser.username}</span>
          <Send className="w-5 h-5 -rotate-12" />
        </div>

        {/* Instagram Notes Section */}
        <div className="p-3 border-b border-zinc-800/40 overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold text-zinc-400 block mb-2">Notas</span>
          <div className="flex gap-4">
            {/* My Note */}
            <div className="flex flex-col items-center min-w-[65px] cursor-pointer" onClick={() => setEditingNote(true)}>
              <div className="relative mb-1">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[9px] px-2 py-0.5 rounded-full shadow border border-zinc-700 whitespace-nowrap max-w-[80px] truncate">
                  {myNote}
                </div>
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-zinc-700"
                />
              </div>
              <span className="text-[10px] text-zinc-400">Sua nota</span>
            </div>

            {/* Friends Notes */}
            {conversations.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveConvId(c.id)}
                className="flex flex-col items-center min-w-[65px] cursor-pointer"
              >
                <div className="relative mb-1">
                  {c.note && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[9px] px-2 py-0.5 rounded-full shadow border border-zinc-700 whitespace-nowrap max-w-[80px] truncate">
                      {c.note}
                    </div>
                  )}
                  <img
                    src={c.friend.avatar}
                    alt={c.friend.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                </div>
                <span className="text-[10px] text-zinc-400 truncate max-w-[60px]">
                  {c.friend.username}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Search Input */}
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Pesquisar mensagens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-3 py-1.5 text-xs focus:outline-none placeholder-zinc-500"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/30">
          {filteredConvs.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setActiveConvId(conv.id)}
              className={`p-3 flex items-center gap-3 cursor-pointer transition-colors ${
                activeConvId === conv.id ? 'bg-zinc-800/50' : 'hover:bg-zinc-900/40'
              }`}
            >
              <div className="relative">
                <img
                  src={conv.friend.avatar}
                  alt={conv.friend.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-black" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-semibold truncate">{conv.friend.name}</span>
                  <span className="text-[10px] text-zinc-500">{conv.updatedAt}</span>
                </div>
                <p className="text-xs text-zinc-400 truncate mt-0.5">{conv.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Messages Pane (Right Pane) */}
      <div className={`flex-1 flex flex-col ${!activeConvId && 'hidden md:flex'}`}>
        {activeConv ? (
          <>
            {/* Chat Header */}
            <div className="p-3.5 border-b border-zinc-800 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveConvId(null)}
                  className="md:hidden p-1 text-zinc-400 hover:text-white"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <img
                  src={activeConv.friend.avatar}
                  alt={activeConv.friend.username}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold">{activeConv.friend.name}</span>
                    {activeConv.friend.isVerified && (
                      <span className="text-blue-500 text-xs">✓</span>
                    )}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-medium">Online agora</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-purple-400 bg-purple-950/40 px-2.5 py-1 rounded-full border border-purple-800/40">
                <Sparkles className="w-3.5 h-3.5" /> Respostas IA ativas
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {activeConv.messages.map((msg) => {
                const isMe = msg.senderId === 'currentUser';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        isMe
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-zinc-800 text-zinc-100 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-zinc-500 mt-1 px-1">
                      {msg.createdAt}
                    </span>
                  </div>
                );
              })}

              {isTypingAi && (
                <div className="flex items-center gap-2 text-xs text-zinc-400 italic">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-400" />
                  <span>{activeConv.friend.name} está digitando...</span>
                </div>
              )}
            </div>

            {/* Message Input Bar */}
            <form onSubmit={handleSend} className="p-3 border-t border-zinc-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Enviar mensagem..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-zinc-600 placeholder-zinc-500"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="p-2.5 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-16 h-16 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400">
              <Send className="w-8 h-8 -rotate-12" />
            </div>
            <h3 className="text-lg font-semibold">Suas Mensagens</h3>
            <p className="text-xs text-zinc-400 max-w-xs">
              Envie fotos e mensagens diretas para amigos com inteligência artificial integrada.
            </p>
          </div>
        )}
      </div>

      {/* Edit Note Modal */}
      {editingNote && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 w-full max-w-xs text-center space-y-3">
            <h4 className="font-bold text-sm">Compartilhar uma nota</h4>
            <input
              type="text"
              value={myNote}
              onChange={(e) => setMyNote(e.target.value)}
              maxLength={60}
              placeholder="O que está acontecendo?..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-xs text-white focus:outline-none"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingNote(false)}
                className="px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
              >
                Cancelar
              </button>
              <button
                onClick={() => setEditingNote(false)}
                className="px-4 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded-lg hover:bg-blue-600"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
