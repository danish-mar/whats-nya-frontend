/**
 * File: WhatsApp Service
 * Description: WhatsApp session API calls
 * Path: ./client/src/services/whatsapp.ts
 */

import api from './api';
import { WhatsAppSession } from '@/types';

interface SessionResponse {
  success: boolean;
  message: string;
  data: {
    sessionId: string;
  };
}

interface SessionsResponse {
  success: boolean;
  message: string;
  data: {
    sessions: WhatsAppSession[];
  };
}

export const whatsappService = {
  async createSession(): Promise<string> {
    const response = await api.post<SessionResponse>('/whatsapp/session');
    return response.data.data.sessionId;
  },

  async getSessions(): Promise<WhatsAppSession[]> {
    const response = await api.get<SessionsResponse>('/whatsapp/sessions');
    return response.data.data.sessions;
  },

  async getSession(sessionId: string): Promise<WhatsAppSession> {
    const response = await api.get<{ data: { session: WhatsAppSession } }>(
      `/whatsapp/session/${sessionId}`
    );
    return response.data.data.session;
  },

  async disconnectSession(sessionId: string): Promise<void> {
    await api.delete(`/whatsapp/session/${sessionId}`);
  },

  async getQRCode(sessionId: string): Promise<string> {
    const response = await api.get<{ data: { qrCode: string } }>(
      `/whatsapp/session/${sessionId}/qr`
    );
    return response.data.data.qrCode;
  },
};
