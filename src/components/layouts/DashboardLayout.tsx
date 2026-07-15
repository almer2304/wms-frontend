'use client';

import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/useAuthStore';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);
  const initializeAuth = useAuthStore((state) => state.initialize);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initializeAuth();
    setMounted(true);
  }, [initializeAuth]);

  if (!mounted) return null; // Avoid hydration mismatch on initial load

  return (
    <div className="min-h-screen bg-background">
      <Sidebar className="hidden sm:block" />
      <div
        className={cn(
          "transition-all duration-300 ease-in-out flex flex-col min-h-screen",
          sidebarOpen ? "sm:ml-64" : "sm:ml-0"
        )}
      >
        <Navbar />
        <main className="flex-1 p-4 md:p-6 lg:p-8 w-full max-w-7xl mx-auto">
          {children}
        </main>
        <footer className="py-6 text-center text-sm text-muted-foreground mt-auto border-t bg-background">
          <p>&copy; 2026 WMS Pro. Hak Cipta Dilindungi.</p>
          <p className="mt-1">Dikelola dan dikembangkan oleh <strong>SMKN 10 JAKARTA</strong>.</p>
        </footer>
      </div>
    </div>
  );
}
