/**
 * File: WebSocket Service (With debugging)
 * Path: ./client/src/services/websocket.ts
 */

import { io, Socket } from 'socket.io-client';
import { WSEvents } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils/storage';

class WebSocketService {
  private socket: Socket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  connect(): void {
    const token = storage.get<string>(STORAGE_KEYS.AUTH_TOKEN);
    
    if (!token) {
      console.error('No auth token found for WebSocket connection');
      return;
    }

    const WS_URL = 'http://192.168.1.72:3080';

    this.socket = io(WS_URL, {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: this.maxReconnectAttempts,
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('✅ WebSocket connected');
      this.reconnectAttempts = 0;
    });

    this.socket.on('disconnect', (reason) => {
      console.warn('⚠️ WebSocket disconnected:', reason);
    });

    this.socket.on('connect_error', (error) => {
      console.error('❌ WebSocket connection error:', error);
      this.reconnectAttempts++;

      if (this.reconnectAttempts >= this.maxReconnectAttempts) {
        console.error('Max reconnection attempts reached');
      }
    });

    // Debug: Listen to ALL events
    this.socket.onAny((eventName, ...args) => {
      console.log('🔔 WebSocket event received:', eventName, args);
    });
  }

  on(event: WSEvents | string, callback: (data: any) => void): void {
    console.log('📡 Registering WebSocket listener for:', event);
    this.socket?.on(event, (data) => {
      console.log('📨 WebSocket callback triggered for:', event, data);
      callback(data);
    });
  }

  off(event: WSEvents | string, callback?: (data: any) => void): void {
    if (callback) {
      this.socket?.off(event, callback);
    } else {
      this.socket?.off(event);
    }
  }

  emit(event: string, data?: any): void {
    this.socket?.emit(event, data);
  }

  joinSession(sessionId: string): void {
    this.emit('join_session', sessionId);
  }

  leaveSession(sessionId: string): void {
    this.emit('leave_session', sessionId);
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export default new WebSocketService();
