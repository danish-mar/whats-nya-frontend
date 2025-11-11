/**
 * File: TypeScript Type Definitions
 * Description: Shared types for the frontend
 * Path: ./client/src/types/index.ts
 */

// User types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Theme types
export type ThemeMode = 'light' | 'dark' | 'auto';

export interface ThemeConfig {
  mode: ThemeMode;
  accentColor: string; // RGB format: "147 51 234"
  wallpaper?: {
    url: string;
    blur: number;
    opacity: number;
  };
}

// Session types
export enum SessionStatus {
  INITIALIZING = 'initializing',
  QR_SCAN_PENDING = 'qr_scan_pending',
  SYNCING = 'syncing',
  READY = 'ready',
  DISCONNECTED = 'disconnected',
  FAILED = 'failed',
}

export interface WhatsAppSession {
  _id: string;
  userId: string;
  sessionId: string;
  phoneNumber?: string;
  status: SessionStatus;
  syncProgress?: number;
  createdAt: string;
  updatedAt: string;
}

// Message types
export interface Message {
  _id: string;
  sessionId: string;
  messageId: string;
  chatId: string;
  fromMe: boolean;
  sender: string;
  body: string;
  timestamp: string;
  hasMedia: boolean;
  mediaType?: string;
  isGroupMsg: boolean;
  ackStatus: number;
  isRead: boolean;
  readAt?: string;
}

// Chat types
export interface Chat {
  _id: string;
  sessionId: string;
  chatId: string;
  name: string;
  isGroup: boolean;
  participants?: string[];
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

// Contact types
export interface Contact {
  _id: string;
  sessionId: string;
  contactId: string;
  name?: string;
  pushName?: string;
  phoneNumber: string;
  profilePicUrl?: string;
  isMyContact: boolean;
  isBlocked: boolean;
}

// WebSocket event types
export enum WSEvents {
  QR_CODE = 'qr_code',
  SESSION_STATUS = 'session_status',
  MESSAGE_RECEIVED = 'message_received',
  SYNC_PROGRESS = 'sync_progress',
  ERROR = 'error',
    
  MESSAGE_ACK = 'message_ack',
  
  // Chat events
  CHAT_UPDATED = 'chat_updated',
}

// UI State types
export interface UIState {
  sidebarCollapsed: boolean;
  chatListCollapsed: boolean;
  activeChat: string | null;
  activeSession: string | null;
}
