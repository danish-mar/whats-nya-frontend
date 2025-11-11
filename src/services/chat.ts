/**
 * File: Chat Service
 * Description: Chat and message API calls
 * Path: ./client/src/services/chat.ts
 */

import api from './api';
import { Chat, Message } from '@/types';

interface ChatsResponse {
  success: boolean;
  data: {
    chats: Chat[];
    count: number;
  };
}

interface MessagesResponse {
  success: boolean;
  data: {
    messages: Message[];
    count: number;
  };
}

interface SendMessageResponse {
  success: boolean;
  message: string;
  data: {
    message: Message;
  };
}

export const chatService = {
  // Get all chats for a session
  async getChats(sessionId: string, limit = 100, skip = 0): Promise<Chat[]> {
    const response = await api.get<ChatsResponse>(
      `/chats/${sessionId}?limit=${limit}&skip=${skip}`
    );
    return response.data.data.chats;
  },

  // Get specific chat
  async getChat(sessionId: string, chatId: string): Promise<Chat> {
    const response = await api.get<{ data: { chat: Chat } }>(
      `/chats/${sessionId}/chat/${chatId}`
    );
    return response.data.data.chat;
  },

  // Get messages for a chat
  async getMessages(
    sessionId: string,
    chatId: string,
    limit = 50,
    skip = 0
  ): Promise<Message[]> {
    const response = await api.get<MessagesResponse>(
      `/messages/${sessionId}/chat/${chatId}?limit=${limit}&skip=${skip}`
    );
    return response.data.data.messages;
  },

  // Send text message
  async sendMessage(sessionId: string, chatId: string, message: string): Promise<Message> {
    const response = await api.post<SendMessageResponse>(`/messages/${sessionId}/send`, {
      chatId,
      message,
    });
    return response.data.data.message;
  },

  // Send media message
  async sendMedia(
    sessionId: string,
    chatId: string,
    mediaBase64: string,
    mimetype: string,
    caption?: string,
    filename?: string
  ): Promise<Message> {
    const response = await api.post<SendMessageResponse>(`/messages/${sessionId}/send-media`, {
      chatId,
      mediaBase64,
      mimetype,
      caption,
      filename,
    });
    return response.data.data.message;
  },

  // Mark messages as read
  async markAsRead(sessionId: string, chatId: string, messageIds?: string[]): Promise<void> {
    await api.post(`/messages/${sessionId}/chat/${chatId}/read`, { messageIds });
  },

  // Get unread count
  async getUnreadCount(sessionId: string, chatId?: string): Promise<number> {
    const response = await api.get<{ data: { count: number } }>(
      `/messages/${sessionId}/unread${chatId ? `?chatId=${chatId}` : ''}`
    );
    return response.data.data.count;
  },
};
