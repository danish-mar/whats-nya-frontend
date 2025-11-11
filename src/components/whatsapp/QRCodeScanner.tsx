/**
 * File: QR Code Scanner Component
 * Description: Display QR code for WhatsApp pairing
 * Path: ./client/src/components/whatsapp/QRCodeScanner.tsx
 */

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, CheckCircle, Loader2 } from 'lucide-react';
import { SessionStatus, WSEvents } from '@/types';
import websocketService from '@/services/websocket';
import { cn } from '@/utils/cn';

interface QRCodeScannerProps {
  sessionId: string;
  onComplete?: () => void;
}

export const QRCodeScanner = ({ sessionId, onComplete }: QRCodeScannerProps) => {
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [status, setStatus] = useState<SessionStatus>(SessionStatus.INITIALIZING);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Join session room
    websocketService.joinSession(sessionId);

    // Listen for QR code
    const handleQRCode = (data: { sessionId: string; qrCode: string }) => {
      if (data.sessionId === sessionId) {
        setQrCode(data.qrCode);
        setStatus(SessionStatus.QR_SCAN_PENDING);
      }
    };

    // Listen for status updates
    const handleStatus = (data: { sessionId: string; status: SessionStatus }) => {
      if (data.sessionId === sessionId) {
        setStatus(data.status);
        if (data.status === SessionStatus.READY) {
          setTimeout(() => onComplete?.(), 1500);
        }
      }
    };

    // Listen for sync progress
    const handleProgress = (data: { sessionId: string; progress: number }) => {
      if (data.sessionId === sessionId) {
        setProgress(data.progress);
      }
    };

    websocketService.on(WSEvents.QR_CODE, handleQRCode);
    websocketService.on(WSEvents.SESSION_STATUS, handleStatus);
    websocketService.on(WSEvents.SYNC_PROGRESS, handleProgress);

    return () => {
      websocketService.off(WSEvents.QR_CODE, handleQRCode);
      websocketService.off(WSEvents.SESSION_STATUS, handleStatus);
      websocketService.off(WSEvents.SYNC_PROGRESS, handleProgress);
      websocketService.leaveSession(sessionId);
    };
  }, [sessionId, onComplete]);

  const getStatusMessage = () => {
    switch (status) {
      case SessionStatus.INITIALIZING:
        return 'Initializing session...';
      case SessionStatus.QR_SCAN_PENDING:
        return 'Scan QR code with your phone';
      case SessionStatus.SYNCING:
        return `Syncing messages... ${progress}%`;
      case SessionStatus.READY:
        return 'Connected successfully!';
      case SessionStatus.FAILED:
        return 'Connection failed';
      default:
        return 'Connecting...';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      {/* QR Code Display */}
      {status === SessionStatus.QR_SCAN_PENDING && qrCode && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative mb-6"
        >
          {/* Animated Border */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: `linear-gradient(45deg, 
                rgb(var(--accent-color)) 0%, 
                rgb(var(--accent-hover)) 100%)`,
              padding: '3px',
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="w-full h-full bg-[rgb(var(--bg-primary))] rounded-3xl" />
          </motion.div>

          {/* QR Code */}
          <div className="relative p-6 bg-white rounded-3xl">
            <img
              src={qrCode}
              alt="WhatsApp QR Code"
              className="w-64 h-64 rounded-xl"
            />
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {status === SessionStatus.INITIALIZING && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="mb-6"
        >
          <Loader2 size={64} className="accent-text" />
        </motion.div>
      )}

      {/* Syncing State */}
      {status === SessionStatus.SYNCING && (
        <motion.div className="mb-6 w-full max-w-md">
          <div className="h-2 bg-[rgb(var(--bg-secondary))] rounded-full overflow-hidden">
            <motion.div
              className="h-full accent-bg"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
      )}

      {/* Success State */}
      {status === SessionStatus.READY && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="mb-6"
        >
          <CheckCircle size={64} className="text-green-500" />
        </motion.div>
      )}

      {/* Status Message */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-[rgb(var(--text-primary))] mb-2">
          {getStatusMessage()}
        </h3>
        
        {status === SessionStatus.QR_SCAN_PENDING && (
          <div className="flex items-center justify-center gap-2 text-[rgb(var(--text-secondary))]">
            <Smartphone size={18} />
            <p className="text-sm">Open WhatsApp on your phone</p>
          </div>
        )}
      </div>

      {/* Instructions */}
      {status === SessionStatus.QR_SCAN_PENDING && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={cn(
            'w-full max-w-md p-4 rounded-xl',
            'bg-[rgb(var(--bg-secondary))]/50 border border-[rgb(var(--border-color))]'
          )}
        >
          <ol className="text-sm text-[rgb(var(--text-secondary))] space-y-2 list-decimal list-inside">
            <li>Open WhatsApp on your phone</li>
            <li>
              Tap <strong className="accent-text">Menu</strong> or{' '}
              <strong className="accent-text">Settings</strong>
            </li>
            <li>
              Tap <strong className="accent-text">Linked Devices</strong>
            </li>
            <li>
              Tap <strong className="accent-text">Link a Device</strong>
            </li>
            <li>Point your phone at this screen to scan the code</li>
          </ol>
        </motion.div>
      )}
    </div>
  );
};
