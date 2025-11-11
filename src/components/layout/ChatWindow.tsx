/**
 * File: Chat Window Component (Fixed - No auto-scroll effect)
 * Path: ./client/src/components/layout/ChatWindow.tsx
 */

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, Smile, MoreVertical, Loader2 } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useChatStore } from '@/store/chatStore';
import { useMessages } from '@/hooks/useMessages';
import { formatMessageTime } from '@/utils/format';
import { cn } from '@/utils/cn';

export const ChatWindow = () => {
  const activeChat = useUIStore((state) => state.activeChat);
  const activeSession = useChatStore((state) => state.activeSession);
  const chats = useChatStore((state) => state.chats);
  
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, isLoading, isSending, sendMessage } = useMessages(
    activeSession,
    activeChat
  );

  const currentChat = chats.find((c) => c.chatId === activeChat);

  const handleSend = async () => {
    if (!message.trim() || isSending) return;

    try {
      await sendMessage(message);
      setMessage('');
      // Scroll after sending
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      // Error handled in hook
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!activeChat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgb(var(--bg-primary))]">
        <div className="text-center">
          <p className="text-2xl font-semibold text-[rgb(var(--text-primary))] mb-2">
            Welcome to Nya.chat
          </p>
          <p className="text-[rgb(var(--text-secondary))]">
            Select a chat to start messaging
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[rgb(var(--bg-primary))]">
      {/* Chat Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[rgb(var(--border-color))] bg-[rgb(var(--bg-secondary))]/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full accent-bg flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {currentChat?.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-[rgb(var(--text-primary))]">
              {currentChat?.name}
            </h3>
            <p className="text-xs text-[rgb(var(--text-secondary))]">
              {currentChat?.isGroup 
                ? `${currentChat.participants?.length || 0} participants` 
                : 'Click to view info'}
            </p>
          </div>
        </div>
        
        <button className="p-2 rounded-lg hover:bg-[rgb(var(--bg-primary))] transition-smooth">
          <MoreVertical size={20} className="text-[rgb(var(--text-secondary))]" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 size={32} className="accent-text animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-[rgb(var(--text-secondary))]">No messages yet</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={msg.messageId}
              className={cn('flex', msg.fromMe ? 'justify-end' : 'justify-start')}
            >
              <div
                className={cn(
                  'max-w-[70%] px-4 py-2.5 rounded-2xl elevation-1',
                  msg.fromMe
                    ? 'rounded-tr-sm accent-bg text-white'
                    : 'rounded-tl-sm bg-[rgb(var(--bg-secondary))] text-[rgb(var(--text-primary))]'
                )}
              >
                {msg.isGroupMsg && !msg.fromMe && (
                  <p className={cn(
                    'text-xs font-semibold mb-1',
                    msg.fromMe ? 'text-white/70' : 'accent-text'
                  )}>
                    {msg.sender.split('@')[0]}
                  </p>
                )}
                <p className="text-sm whitespace-pre-wrap break-words">{msg.body}</p>
                <div className="flex items-center gap-2 mt-1 justify-end">
                  <span
                    className={cn(
                      'text-xs',
                      msg.fromMe ? 'text-white/70' : 'text-[rgb(var(--text-secondary))]'
                    )}
                  >
                    {formatMessageTime(msg.timestamp)}
                  </span>
                  {msg.fromMe && (
                    <span className={cn('text-xs', msg.fromMe ? 'text-white/70' : '')}>
                      {msg.ackStatus >= 3 ? '✓✓' : msg.ackStatus >= 2 ? '✓✓' : '✓'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="px-6 py-4 border-t border-[rgb(var(--border-color))] bg-[rgb(var(--bg-secondary))]/50 backdrop-blur-sm">
        <div className="flex items-end gap-3">
          <button className="p-2 rounded-lg hover:bg-[rgb(var(--bg-primary))] transition-smooth mb-1">
            <Paperclip size={20} className="text-[rgb(var(--text-secondary))]" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              disabled={isSending}
              className={cn(
                'w-full px-4 py-3 pr-12 rounded-xl',
                'bg-[rgb(var(--bg-primary))] border border-[rgb(var(--border-color))]',
                'text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-secondary))]',
                'focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent-color))]',
                'transition-smooth',
                'disabled:opacity-50'
              )}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-[rgb(var(--bg-secondary))] transition-smooth">
              <Smile size={20} className="text-[rgb(var(--text-secondary))]" />
            </button>
          </div>

          <button
            onClick={handleSend}
            disabled={!message.trim() || isSending}
            className={cn(
              'p-3 rounded-xl accent-bg text-white transition-smooth mb-1',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            {isSending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};
