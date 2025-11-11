/**
 * File: useMessages Hook (FINAL - No duplicates)
 * Path: ./client/src/hooks/useMessages.ts
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import { Message, WSEvents } from '@/types';
import { chatService } from '@/services/chat';
import { useChatStore } from '@/store/chatStore';
import websocketService from '@/services/websocket';
import toast from 'react-hot-toast';

export const useMessages = (sessionId: string | null, chatId: string | null) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messageIdsRef = useRef<Set<string>>(new Set());

  const sendMessage = useCallback(
    async (text: string) => {
      if (!sessionId || !chatId || !text.trim()) return;

      setIsSending(true);
      try {
        const message = await chatService.sendMessage(sessionId, chatId, text);
        
        // Add to messages if not already present
        if (!messageIdsRef.current.has(message.messageId)) {
          messageIdsRef.current.add(message.messageId);
          setMessages((prev) => [...prev, message]);
          useChatStore.getState().addMessage(chatId, message);
        }
        
        return message;
      } catch (error: any) {
        console.error('Failed to send message:', error);
        toast.error('Failed to send message');
        throw error;
      } finally {
        setIsSending(false);
      }
    },
    [sessionId, chatId]
  );

  useEffect(() => {
    if (!sessionId || !chatId) {
      setMessages([]);
      messageIdsRef.current.clear();
      return;
    }

    let isMounted = true;

    // Fetch messages
    const fetchMessages = async () => {
      setIsLoading(true);
      try {
        const data = await chatService.getMessages(sessionId, chatId);
        if (isMounted) {
          // Build set of messageIds for duplicate checking
          const messageIds = new Set(data.map(m => m.messageId));
          messageIdsRef.current = messageIds;
          setMessages(data);
          useChatStore.getState().setMessages(chatId, data);
        }
      } catch (error: any) {
        console.error('Failed to fetch messages:', error);
        if (isMounted) {
          toast.error('Failed to load messages');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    // Mark as read
    const markAsRead = async () => {
      try {
        await chatService.markAsRead(sessionId, chatId);
      } catch (error) {
        console.error('Failed to mark as read:', error);
      }
    };

    fetchMessages();
    markAsRead();

    // Listen for new messages via WebSocket
    const handleNewMessage = (data: any) => {
      console.log('🔔 WebSocket message received:', data);
      
      // Check if message is for this chat
      if (data.message && data.message.chatId === chatId) {
        console.log('✅ Message is for current chat');
        
        // Check if message already exists using Set
        if (!messageIdsRef.current.has(data.message.messageId)) {
          console.log('➕ Adding new message:', data.message.messageId);
          
          if (isMounted) {
            messageIdsRef.current.add(data.message.messageId);
            setMessages((prev) => [...prev, data.message]);
            useChatStore.getState().addMessage(chatId, data.message);
          }
        } else {
          console.log('⚠️ Message already exists, skipping:', data.message.messageId);
        }
      }
    };

    // Listen for message_received event
    console.log('👂 Setting up WebSocket listener for chat:', chatId);
    websocketService.on(WSEvents.MESSAGE_RECEIVED, handleNewMessage);

    return () => {
      console.log('🔌 Cleaning up WebSocket listener for chat:', chatId);
      isMounted = false;
      websocketService.off(WSEvents.MESSAGE_RECEIVED, handleNewMessage);
    };
  }, [sessionId, chatId]);

  return {
    messages,
    isLoading,
    isSending,
    sendMessage,
  };
};
