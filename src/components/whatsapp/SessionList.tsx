/**
 * File: Session List Component
 * Description: List of all WhatsApp sessions
 * Path: ./client/src/components/whatsapp/SessionList.tsx
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { WhatsAppSession } from '@/types';
import { SessionCard } from './SessionCard';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { QRCodeScanner } from './QRCodeScanner';
import { whatsappService } from '@/services/whatsapp';
import { useChatStore } from '@/store/chatStore';
import toast from 'react-hot-toast';

interface SessionListProps {
  sessions: WhatsAppSession[];
  onRefresh: () => void;
}

export const SessionList = ({ sessions, onRefresh }: SessionListProps) => {
  const [showQRModal, setShowQRModal] = useState(false);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  const activeSession = useChatStore((state) => state.activeSession);
  const setActiveSession = useChatStore((state) => state.setActiveSession);

  const handleCreateSession = async () => {
    setIsCreating(true);
    try {
      const sessionId = await whatsappService.createSession();
      setCurrentSessionId(sessionId);
      setShowQRModal(true);
      toast.success('Session created! Scan the QR code');
      onRefresh();
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to create session';
      toast.error(message);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDisconnect = async (sessionId: string) => {
    if (!confirm('Are you sure you want to disconnect this session?')) return;

    try {
      await whatsappService.disconnectSession(sessionId);
      toast.success('Session disconnected');
      onRefresh();
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to disconnect session';
      toast.error(message);
    }
  };

  const handleQRComplete = () => {
    setShowQRModal(false);
    setCurrentSessionId(null);
    onRefresh();
    toast.success('WhatsApp connected successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[rgb(var(--text-primary))]">
            WhatsApp Sessions
          </h2>
          <p className="text-sm text-[rgb(var(--text-secondary))] mt-1">
            Manage your connected WhatsApp devices
          </p>
        </div>
        
        <Button
          onClick={handleCreateSession}
          isLoading={isCreating}
          className="gap-2"
        >
          <Plus size={20} />
          New Session
        </Button>
      </div>

      {/* Sessions Grid */}
      {sessions.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 rounded-full accent-bg/10 flex items-center justify-center mx-auto mb-4">
            <Plus size={40} className="accent-text" />
          </div>
          <h3 className="text-xl font-semibold text-[rgb(var(--text-primary))] mb-2">
            No sessions yet
          </h3>
          <p className="text-[rgb(var(--text-secondary))] mb-6">
            Create your first WhatsApp session to get started
          </p>
          <Button onClick={handleCreateSession} isLoading={isCreating}>
            Create Session
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {sessions.map((session, index) => (
              <motion.div
                key={session.sessionId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
              >
                <SessionCard
                  session={session}
                  onDisconnect={handleDisconnect}
                  onSelect={setActiveSession}
                  isActive={activeSession === session.sessionId}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* QR Code Modal */}
      <Modal
        isOpen={showQRModal}
        onClose={() => {
          setShowQRModal(false);
          setCurrentSessionId(null);
        }}
        title="Connect WhatsApp"
        size="lg"
      >
        {currentSessionId && (
          <QRCodeScanner
            sessionId={currentSessionId}
            onComplete={handleQRComplete}
          />
        )}
      </Modal>
    </div>
  );
};
