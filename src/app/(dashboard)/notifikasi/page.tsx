'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Notifikasi } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, CheckCheck, Package, AlertTriangle, Info } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function NotifikasiPage() {
  const queryClient = useQueryClient();

  const { data: notifications, isLoading } = useQuery({
    queryKey: ['notifications', 'all'],
    queryFn: async () => {
      const res = await api.get<{ data: Notifikasi[] }>('/notifikasi');
      return res.data.data;
    },
  });

  const markAllAsRead = useMutation({
    mutationFn: async () => {
      await api.post('/notifikasi/mark-all-read');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      toast.success('Semua notifikasi ditandai sudah dibaca');
    },
    onError: () => {
      toast.error('Gagal menandai notifikasi');
    }
  });

  const getIcon = (tipe: string) => {
    switch (tipe) {
      case 'stok_minimum': return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'stok_habis': return <Package className="w-5 h-5 text-destructive" />;
      default: return <Info className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Notifikasi" 
        description="Pemberitahuan sistem dan pergerakan stok." 
      >
        <Button 
          variant="outline" 
          onClick={() => markAllAsRead.mutate()}
          disabled={markAllAsRead.isPending || !notifications?.some(n => !n.dibaca)}
        >
          <CheckCheck className="w-4 h-4 mr-2" />
          Tandai semua dibaca
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="p-0 divide-y flex flex-col">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="p-4 flex gap-4">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-3 w-2/3" />
                </div>
              </div>
            ))
          ) : !notifications?.length ? (
            <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
              <Bell className="w-12 h-12 mb-4 opacity-20" />
              <p>Belum ada notifikasi baru</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id} 
                className={`p-4 flex items-start gap-4 transition-colors hover:bg-muted/50 ${!notif.dibaca ? 'bg-primary/5' : ''}`}
              >
                <div className="mt-1 p-2 bg-background rounded-full border shadow-sm flex-shrink-0">
                  {getIcon(notif.tipe)}
                </div>
                <div className="flex-1 space-y-1">
                  <p className={`text-sm ${!notif.dibaca ? 'font-semibold' : 'font-medium'}`}>
                    {notif.judul}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {notif.pesan}
                  </p>
                  <p className="text-xs text-muted-foreground/70">
                    {formatDistanceToNow(new Date(notif.created_at), { addSuffix: true, locale: id })}
                  </p>
                </div>
                {!notif.dibaca && (
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
