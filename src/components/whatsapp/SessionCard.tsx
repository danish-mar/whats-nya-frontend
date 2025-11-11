/**
 * File: Session Card Component
 * Description: Display WhatsApp session info
 * Path: ./client/src/components/whatsapp/SessionCard.tsx
 */

import { motion } from 'framer-motion';
import { Smartphone, Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { WhatsAppSession, SessionStatus } from '@/types';
import { Button } from '@/components/common/Button';
import { formatChatTime } from '@/utils/format';
import { cn } from '@/utils/cn';

interface SessionCardProps {
  session: WhatsAppSession;
  onDisconnect: (sessionId: string) => void;
  onSelect: (sessionId: string) => void;
  isActive: boolean;
}

export const SessionCard = ({ session, onDisconnect, onSelect, isActive }: SessionCardProps) => {
  const getStatusIcon = () => {
    switch (session.status) {
      case SessionStatus.READY:
        return <CheckCircle size={20} className="text-green-500" />;
      case SessionStatus.SYNCING:
        return <Clock size={20} className="accent-text" />;
      case SessionStatus.FAILED:
      case SessionStatus.DISCONNECTED:
        return <XCircle size={20} className="text-red-500" />;
      default:
        return <Clock size={20} className="text-[rgb(var(--text-secondary))]" />;
    }
  };

  const getStatusText = () => {
    switch (session.status) {
      case SessionStatus.READY:
        return 'Connected';
      case SessionStatus.SYNCING:
        return `Syncing ${session.syncProgress}%`;
      case SessionStatus.QR_SCAN_PENDING:
        return 'Waiting for scan';
      case SessionStatus.INITIALIZING:
        return 'Initializing...';
      case SessionStatus.FAILED:
        return 'Failed';
      case SessionStatus.DISCONNECTED:
        return 'Disconnected';
      default:
        return 'Unknown';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => session.status === SessionStatus.READY && onSelect(session.sessionId)}
      className={cn(
        'p-6 rounded-2xl border-2 transition-smooth cursor-pointer',
        'bg-[rgb(var(--bg-secondary))]/50 backdrop-blur-sm',
        isActive
          ? 'border-[rgb(var(--accent-color))] shadow-lg'
          : 'border-[rgb(var(--border-color))] hover:border-[rgb(var(--accent-color))]/50',
        session.status !== SessionStatus.READY && 'opacity-60 cursor-default'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full accent-bg flex items-center justify-center">
            <Smartphone size={24} className="text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-[rgb(var(--text-primary))]">
              {session.phoneNumber || 'New Session'}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              {getStatusIcon()}
              <span className="text-sm text-[rgb(var(--text-secondary))]">
                {getStatusText()}
              </span>
            </div>
          </div>
        </div>

        {session.status !== SessionStatus.INITIALIZING && (
          <Button
            variant="danger"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onDisconnect(session.sessionId);
            }}
          >
            <Trash2 size={16} />
          </Button>
        )}
      </div>

      {/* Session Info */}
      <div className="space-y-2 text-sm text-[rgb(var(--text-secondary))]">
        <div className="flex justify-between">
          <span>Created:</span>
          <span>{formatChatTime(session.createdAt)}</span>
        </div>
        {session.lastSyncedAt && (
          <div className="flex justify-between">
            <span>Last synced:</span>
            <span>{formatChatTime(session.lastSyncedAt)}</span>
          </div>
        )}
      </div>

      {/* Sync Progress Bar */}
      {session.status === SessionStatus.SYNCING && (
        <div className="mt-4">
          <div className="h-2 bg-[rgb(var(--bg-primary))] rounded-full overflow-hidden">
            <motion.div
              className="h-full accent-bg"
              initial={{ width: 0 }}
              animate={{ width: `${session.syncProgress || 0}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};
