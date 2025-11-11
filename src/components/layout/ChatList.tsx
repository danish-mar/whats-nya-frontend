/**
 * File: Chat List Component (Fixed - No framer-motion hover)
 * Description: Collapsible chat list panel with real data
 * Path: ./client/src/components/layout/ChatList.tsx
 */

import { motion } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useChatStore } from '@/store/chatStore';
import { useChat } from '@/hooks/useChat';
import { formatMessageTime } from '@/utils/format';
import { cn } from '@/utils/cn';

export const ChatList = () => {
  const chatListCollapsed = useUIStore((state) => state.chatListCollapsed);
  const toggleChatList = useUIStore((state) => state.toggleChatList);
  const activeChat = useUIStore((state) => state.activeChat);
  const setActiveChat = useUIStore((state) => state.setActiveChat);
  const activeSession = useChatStore((state) => state.activeSession);
  
  const { chats, isLoading } = useChat(activeSession);

  return (
    <motion.div
      animate={{ width: chatListCollapsed ? 80 : 380 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        'relative h-screen flex flex-col',
        'bg-[rgb(var(--bg-primary))]',
        'border-r border-[rgb(var(--border-color))]'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-[rgb(var(--border-color))]">
        {!chatListCollapsed && (
          <h2 className="text-xl font-bold text-[rgb(var(--text-primary))]">Chats</h2>
        )}
        
        <button
          onClick={toggleChatList}
          className={cn(
            'p-2 rounded-lg hover:bg-[rgb(var(--bg-secondary))] transition-smooth',
            chatListCollapsed && 'mx-auto'
          )}
        >
          {chatListCollapsed ? (
            <ChevronRight size={20} className="text-[rgb(var(--text-secondary))]" />
          ) : (
            <ChevronLeft size={20} className="text-[rgb(var(--text-secondary))]" />
          )}
        </button>
      </div>

      {/* Search Bar */}
      {!chatListCollapsed && (
        <div className="px-4 py-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text-secondary))]"
            />
            <input
              type="text"
              placeholder="Search chats..."
              className={cn(
                'w-full pl-10 pr-4 py-2.5 rounded-xl',
                'bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))]',
                'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-secondary))]',
                'focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent-color))]',
                'transition-smooth text-sm'
              )}
            />
          </div>
        </div>
      )}

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-[rgb(var(--text-secondary))]">Loading chats...</p>
          </div>
        ) : chats.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-[rgb(var(--text-secondary))]">No chats yet</p>
          </div>
        ) : (
          chats.map((chat) => (
            <button
              key={chat._id}
              onClick={() => setActiveChat(chat.chatId)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 border-b border-[rgb(var(--border-color))]',
                'transition-smooth hover:bg-[rgb(var(--bg-secondary))]',
                activeChat === chat.chatId && 'bg-[rgb(var(--bg-secondary))]'
              )}
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full accent-bg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">
                  {chat.name.charAt(0).toUpperCase()}
                </span>
              </div>

              {!chatListCollapsed && (
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-sm text-[rgb(var(--text-primary))] truncate">
                      {chat.name}
                    </h3>
                    <span className="text-xs text-[rgb(var(--text-secondary))] flex-shrink-0 ml-2">
                      {chat.lastMessageTime && formatMessageTime(chat.lastMessageTime)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[rgb(var(--text-secondary))] truncate">
                      {chat.lastMessage || 'No messages yet'}
                    </p>
                    {chat.unreadCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 rounded-full accent-bg text-white text-xs font-semibold flex-shrink-0">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </motion.div>
  );
};
