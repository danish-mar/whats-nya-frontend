/**
 * File: Sidebar Component (Fixed - useLocation inside component)
 * Path: ./client/src/components/layout/Sidebar.tsx
 */

import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  MessageSquare,
  Users,
  Settings,
  Smartphone,
  Sun,
  Moon,
  PawPrint,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/utils/cn';

const menuItems = [
  { icon: MessageSquare, label: 'Chats', path: '/' },
  { icon: Users, label: 'Contacts', path: '/contacts' },
  { icon: Smartphone, label: 'Sessions', path: '/sessions' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export const Sidebar = () => {
  // ✅ Move useLocation INSIDE the component
  const location = useLocation();
  const sidebarCollapsed = useUIStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const themeMode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  const toggleTheme = () => {
    setMode(themeMode === 'dark' ? 'light' : 'dark');
  };

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        'relative h-screen flex flex-col',
        'bg-[rgb(var(--bg-secondary))]/80 backdrop-blur-xl',
        'border-r border-[rgb(var(--border-color))]',
        'elevation-2'
      )}
    >
      {/* Logo Section */}
      <div className={cn(
        'flex items-center px-6 py-5 border-b border-[rgb(var(--border-color))]',
        sidebarCollapsed ? 'justify-center' : 'justify-between'
      )}>
        {sidebarCollapsed ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <PawPrint className="accent-text" size={32} strokeWidth={2.5} />
          </motion.div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <PawPrint className="accent-text" size={28} strokeWidth={2} />
              <span className="text-xl font-bold text-[rgb(var(--text-primary))]">
                Nya.chat
              </span>
            </div>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-[rgb(var(--bg-primary))] transition-smooth"
            >
              <ChevronLeft size={20} className="text-[rgb(var(--text-secondary))]" />
            </button>
          </>
        )}
      </div>

      {/* Expand button when collapsed */}
      {sidebarCollapsed && (
        <div className="px-3 py-2">
          <button
            onClick={toggleSidebar}
            className="w-full p-2 rounded-lg hover:bg-[rgb(var(--bg-primary))] transition-smooth"
          >
            <ChevronRight size={20} className="text-[rgb(var(--text-secondary))] mx-auto" />
          </button>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <Link key={item.path} to={item.path}>
            <motion.button
              whileHover={{ scale: 1.02, x: sidebarCollapsed ? 0 : 4 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'w-full flex items-center gap-3 rounded-xl',
                'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]',
                'hover:bg-[rgb(var(--bg-primary))] transition-smooth',
                'group',
                sidebarCollapsed ? 'justify-center p-3' : 'px-4 py-3',
                location.pathname === item.path && 'bg-[rgb(var(--bg-primary))] accent-text'
              )}
              title={sidebarCollapsed ? item.label : undefined}
            >
              <item.icon
                size={22}
                strokeWidth={2.5}
                className={cn(
                  'flex-shrink-0 transition-smooth',
                  location.pathname === item.path ? 'accent-text' : 'group-hover:accent-text'
                )}
              />
              {!sidebarCollapsed && (
                <span className="font-medium text-sm truncate">{item.label}</span>
              )}
            </motion.button>
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className={cn(
        'px-3 py-4 border-t border-[rgb(var(--border-color))] space-y-2',
        sidebarCollapsed && 'flex flex-col items-center'
      )}>
        {/* Theme Toggle */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={toggleTheme}
          className={cn(
            'w-full flex items-center gap-3 rounded-xl',
            'text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))]',
            'hover:bg-[rgb(var(--bg-primary))] transition-smooth',
            sidebarCollapsed ? 'justify-center p-3' : 'px-4 py-3'
          )}
          title={sidebarCollapsed ? (themeMode === 'dark' ? 'Light Mode' : 'Dark Mode') : undefined}
        >
          {themeMode === 'dark' ? (
            <Sun size={22} strokeWidth={2.5} />
          ) : (
            <Moon size={22} strokeWidth={2.5} />
          )}
          {!sidebarCollapsed && (
            <span className="font-medium text-sm">
              {themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          )}
        </motion.button>

        {/* User Profile */}
        {sidebarCollapsed ? (
          <motion.div
            className="w-10 h-10 rounded-full accent-bg flex items-center justify-center cursor-pointer hover:scale-105 transition-smooth"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white font-semibold text-sm">U</span>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[rgb(var(--bg-primary))] transition-smooth cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full accent-bg flex items-center justify-center">
              <span className="text-white font-semibold text-sm">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[rgb(var(--text-primary))] truncate">
                Demo User
              </p>
              <p className="text-xs text-[rgb(var(--text-secondary))] truncate">
                demo@nya.chat
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.aside>
  );
};
