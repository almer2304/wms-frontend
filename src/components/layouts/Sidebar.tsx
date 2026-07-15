'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';
import { 
  LayoutDashboard, 
  Box, 
  Truck, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  Scale, 
  FileText, 
  Settings, 
  Users, 
  ActivitySquare,
  InfoIcon
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const sidebarOpen = useAppStore((state) => state.sidebarOpen);
  const user = useAuthStore((state) => state.user);

  const routes = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Master Data',
      header: true,
      roles: ['admin', 'staff'],
    },
    {
      label: 'Data Barang',
      icon: Box,
      href: '/barang',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Data Supplier',
      icon: Truck,
      href: '/supplier',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Transaksi',
      header: true,
      roles: ['admin', 'staff'],
    },
    {
      label: 'Barang Masuk',
      icon: ArrowDownToLine,
      href: '/barang-masuk',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Barang Keluar',
      icon: ArrowUpFromLine,
      href: '/barang-keluar',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Penyesuaian Stok',
      icon: Scale,
      href: '/penyesuaian-stok',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Laporan',
      header: true,
      roles: ['admin'],
    },
    {
      label: 'Laporan Transaksi',
      icon: FileText,
      href: '/laporan',
      roles: ['admin'],
    },
    {
      label: 'Pengaturan',
      header: true,
      roles: ['admin', 'staff'],
    },
    {
      label: 'Profil Pengguna',
      icon: Settings,
      href: '/pengaturan/profil',
      roles: ['admin', 'staff'],
    },
    {
      label: 'Manajemen User',
      icon: Users,
      href: '/pengaturan/pengguna',
      roles: ['admin'],
    },
    {
      label: 'Log Aktivitas',
      icon: ActivitySquare,
      href: '/pengaturan/log-aktivitas',
      roles: ['admin'],
    },
    {
      label: 'Tentang Aplikasi',
      icon: InfoIcon,
      href: '/about',
      roles: ['admin', 'staff'],
    },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r transition-transform duration-300 ease-in-out sm:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full sm:-translate-x-64",
        className
      )}
    >
      <div className="h-16 flex items-center px-6 border-b border-border/40">
        <Box className="w-8 h-8 text-primary mr-3" />
        <span className="text-lg font-bold">WMS Pro</span>
      </div>
      <ScrollArea className="h-[calc(100vh-4rem)] pb-10">
        <div className="px-4 py-4 space-y-1">
          {routes.map((route, i) => {
            if (route.roles && user && !route.roles.includes(user.peran)) {
              return null;
            }

            if (route.header) {
              return (
                <div key={`header-${i}`} className="pt-4 pb-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {route.label}
                  </p>
                </div>
              );
            }

            const active = pathname === route.href || pathname.startsWith(route.href + '/');

            return (
              <Link
                key={route.href}
                href={route.href!}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-sm font-medium",
                  active 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {route.icon && <route.icon className={cn("w-5 h-5", active ? "text-primary" : "text-muted-foreground")} />}
                {route.label}
              </Link>
            );
          })}
        </div>
      </ScrollArea>
    </aside>
  );
}
