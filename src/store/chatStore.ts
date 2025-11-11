/**
 * File: Chat Store
 * Description: Zustand store for chat and message management
 * Path: ./client/src/store/chatStore.ts
 */

import { create } from 'zustand';
import { Chat, Message, WhatsAppSession } from '@/types';

interface ChatState {
  sessions: WhatsAppSession[];
  activeSession: string | null;
  chats: Chat[];
  messages: Record<string, Message[]>;
  
  setSessions: (sessions: WhatsAppSession[]) => void;
  setActiveSession: (sessionId: string) => void;
  setChats: (chats: Chat[]) => void;
  setMessages: (chatId: string, messages: Message[]) => void;
  addMessage: (chatId: string, message: Message) => void;
  updateMessageStatus: (chatId: string, messageId: string, status: number) => void;
  clearChatData: () => void;
}

export const useChatStore = create<ChatState>()((set) => ({
  sessions: [],
  activeSession: null,
  chats: [],
  messages: {},

  setSessions: (sessions) => set({ sessions }),

  setActiveSession: (sessionId) => set({ activeSession: sessionId }),

  setChats: (chats) => set({ chats }),

  setMessages: (chatId, messages) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: messages,
      },
    })),

  addMessage: (chatId, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: [...(state.messages[chatId] || []), message],
      },
    })),

  updateMessageStatus: (chatId, messageId, status) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [chatId]: state.messages[chatId]?.map((msg) =>
          msg.messageId === messageId ? { ...msg, ackStatus: status } : msg
        ) || [],
      },
    })),

  clearChatData: () =>
    set({
      chats: [],
      messages: {},
      activeSession: null,
    }),
}));
