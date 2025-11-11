/**
 * File: Main Layout Component
 * Description: Main layout wrapper that includes sidebar
 * Path: ./client/src/components/layout/MainLayout.tsx
 */

import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { ChatList } from './ChatList';
import { ChatWindow } from './ChatWindow';

export const MainLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <ChatList />
      <ChatWindow />
    </div>
  );
};
