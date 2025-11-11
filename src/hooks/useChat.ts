/**
 * File: useChat Hook (Completely Fixed)
 * Description: Hook for managing chats
 * Path: ./client/src/hooks/useChat.ts
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import { chatService } from '@/services/chat';
import { useChatStore } from '@/store/chatStore';
import toast from 'react-hot-toast';

export const useChat = (sessionId: string | null) => {
  const [isLoading, setIsLoading] = useState(false);
  const chats = useChatStore((state) => state.chats);
  
  // Get store function directly
  const setChatsInStore = useChatStore.getState().setChats;
  
  // Track if we've fetched
  const hasFetchedRef = useRef(false);

  const fetchChats = useCallback(async () => {
    if (!sessionId) return;

    setIsLoading(true);
    try {
      const data = await chatService.getChats(sessionId);
      setChatsInStore(data);
    } catch (error: any) {
      console.error('Failed to fetch chats:', error);
      toast.error('Failed to load chats');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    if (sessionId && !hasFetchedRef.current) {
      fetchChats();
      hasFetchedRef.current = true;
    }

    return () => {
      hasFetchedRef.current = false;
    };
  }, [sessionId]);

  return {
    chats,
    isLoading,
    refetch: fetchChats,
  };
};
