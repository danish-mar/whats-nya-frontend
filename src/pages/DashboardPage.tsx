/**
 * File: Dashboard Page (Fixed - only select active sessions)
 * Path: ./client/src/pages/DashboardPage.tsx
 */

import { useEffect } from 'react';
import { ChatList } from '@/components/layout/ChatList';
import { ChatWindow } from '@/components/layout/ChatWindow';
import { useChatStore } from '@/store/chatStore';
import { whatsappService } from '@/services/whatsapp';
import websocketService from '@/services/websocket';

export const DashboardPage = () => {
  const activeSession = useChatStore((state) => state.activeSession);
  const setActiveSession = useChatStore((state) => state.setActiveSession);
  const setSessions = useChatStore((state) => state.setSessions);

  useEffect(() => {
    // Connect WebSocket if not connected
    if (!websocketService.isConnected()) {
      websocketService.connect();
    }

    // Fetch sessions and auto-select NEWEST ready one
    const fetchSessions = async () => {
      try {
        const sessions = await whatsappService.getSessions();
        
        console.log('📱 All sessions:', sessions);
        
        setSessions(sessions);

        // Filter for ONLY ready sessions
        const readySessions = sessions.filter((s) => s.status === 'ready');
        
        console.log('✅ Ready sessions:', readySessions);

        if (readySessions.length > 0) {
          // Sort by createdAt and get the NEWEST
          const newestSession = readySessions.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )[0];
          
          console.log('🎯 Auto-selecting newest ready session:', newestSession.sessionId);
          setActiveSession(newestSession.sessionId);
        } else {
          console.warn('⚠️ No ready sessions found');
          setActiveSession(null);
        }
      } catch (error) {
        console.error('Failed to fetch sessions:', error);
      }
    };

    fetchSessions();
  }, []); // Empty deps - only run once on mount

  // Show message if no session
  if (!activeSession) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgb(var(--bg-primary))]">
        <div className="text-center">
          <p className="text-2xl font-semibold text-[rgb(var(--text-primary))] mb-2">
            No Active Session
          </p>
          <p className="text-[rgb(var(--text-secondary))] mb-4">
            Please create and connect a WhatsApp session first
          </p>
          <a
            href="/sessions"
            className="inline-block px-6 py-3 rounded-xl accent-bg text-white font-semibold hover:opacity-90 transition-smooth"
          >
            Go to Sessions
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <ChatList />
      <ChatWindow />
    </>
  );
};
 