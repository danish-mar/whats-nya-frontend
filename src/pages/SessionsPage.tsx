/**
 * File: Sessions Page
 * Description: WhatsApp sessions management page
 * Path: ./client/src/pages/SessionsPage.tsx
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SessionList } from '@/components/whatsapp/SessionList';
import { WhatsAppSession } from '@/types';
import { whatsappService } from '@/services/whatsapp';
import websocketService from '@/services/websocket';
import { Loader2 } from 'lucide-react';

export const SessionsPage = () => {
  const [sessions, setSessions] = useState<WhatsAppSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const data = await whatsappService.getSessions();
      setSessions(data);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Connect WebSocket
    if (!websocketService.isConnected()) {
      websocketService.connect();
    }

    fetchSessions();
  }, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[rgb(var(--bg-primary))]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Loader2 size={48} className="accent-text" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[rgb(var(--bg-primary))] p-8">
      <div className="max-w-7xl mx-auto">
        <SessionList sessions={sessions} onRefresh={fetchSessions} />
      </div>
    </div>
  );
};
