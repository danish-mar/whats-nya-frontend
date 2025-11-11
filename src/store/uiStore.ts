/**
 * File: UI Store
 * Description: Zustand store for UI state (sidebar, chat list collapse)
 * Path: ./client/src/store/uiStore.ts
 */

import { create } from 'zustand';
import { storage, STORAGE_KEYS } from '@/utils/storage';

interface UIState {
  sidebarCollapsed: boolean;
  chatListCollapsed: boolean;
  activeChat: string | null;
  
  toggleSidebar: () => void;
  toggleChatList: () => void;
  setActiveChat: (chatId: string | null) => void;
  loadUIState: () => void;
}

const DEFAULT_UI_STATE = {
  sidebarCollapsed: false,
  chatListCollapsed: false,
  activeChat: null,
};

export const useUIStore = create<UIState>((set, get) => ({
  ...DEFAULT_UI_STATE,

  toggleSidebar: () => {
    const newState = !get().sidebarCollapsed;
    set({ sidebarCollapsed: newState });
    storage.set(STORAGE_KEYS.UI_STATE, get());
  },

  toggleChatList: () => {
    const newState = !get().chatListCollapsed;
    set({ chatListCollapsed: newState });
    storage.set(STORAGE_KEYS.UI_STATE, get());
  },

  setActiveChat: (chatId) => {
    set({ activeChat: chatId });
  },

  loadUIState: () => {
    const saved = storage.get<Partial<UIState>>(STORAGE_KEYS.UI_STATE);
    if (saved) {
      set({
        sidebarCollapsed: saved.sidebarCollapsed ?? false,
        chatListCollapsed: saved.chatListCollapsed ?? false,
      });
    }
  },
}));
