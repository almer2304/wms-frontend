'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useDetailPenyesuaianStok, useProcessPenyesuaianStok } from '@/lib/hooks/useTransaction';
import { useRouter } from 'next/navigation';
import { CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { useAuthStore } from '@/store/useAuthStore';

export default function DetailPenyesuaianStokPage({ params }: { params: { id: string } }) {
  const { data: transaksi, isLoading } = useDetailPenyesuaianStok(params.id);
  const processTransaksi = useProcessPenyesuaianStok();
  const { user } = useAuthStore();
  
  const [dialogOpen, setDialogOpen] = useState(false);

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Memuat data...</div>;
  }

  if (!transaksi) {
    return <div className="p-8 text-center text-destructive">Transaksi tidak ditemukan</div>;
  }

  const handleAction = () => {
    setDialogOpen(true);
  };

  const confirmAction = () => {
    processTransaksi.mutate(
      params.id,
      {
        onSuccess: () => {
          setDialogOpen(false);
        }
      }
    );
  };

  const statusVariants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    draft: 'secondary',
    proses: 'default',
    selesai: 'default',
    batal: 'destructive',
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title={`Detail Penyesuaian Stok`} 
        description={`No. Referensi: ${transaksi.nomor_referensi}`} 
      >
        {transaksi.status === 'draft' && user?.peran === 'admin' && (
          <div className="flex gap-2">
            <Button onClick={handleAction}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Proses Selesai
            </Button>
          </div>
        )}
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Daftar Item Penyesuaian</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Kode</TableHead>
                  <TableHead>Nama Barang</TableHead>
                  <TableHead className="text-center">Stok Sistem</TableHead>
                  <TableHead className="text-center">Stok Fisik</TableHead>
                  <TableHead className="text-center">Selisih</TableHead>
                  <TableHead>Keterangan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transaksi.detail?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.barang?.kode}</TableCell>
                    <TableCell>{item.barang?.nama}</TableCell>
                    <TableCell className="text-center">{item.stok_sistem}</TableCell>
                    <TableCell className="text-center font-bold">{item.stok_fisik}</TableCell>
                    <TableCell className="text-center">
                      <span className={`font-semibold ${item.selisih > 0 ? 'text-emerald-500' : item.selisih < 0 ? 'text-destructive' : ''}`}>
                        {item.selisih > 0 ? `+${item.selisih}` : item.selisih}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.keterangan || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="md:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Informasi Transaksi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge className="mt-1" variant={statusVariants[transaksi.status] || 'outline'}>
                {transaksi.status.toUpperCase()}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tanggal Penyesuaian</p>
              <p className="font-medium mt-1">
                {(() => {
                  try { return format(new Date(transaksi.tanggal_penyesuaian), 'dd MMMM yyyy, HH:mm', { locale: localeId }); }
                  catch { return '-'; }
                })()}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Keterangan Umum</p>
              <p className="font-medium mt-1 text-sm">{transaksi.keterangan || '-'}</p>
            </div>
            <div className="pt-4 border-t space-y-3">
              <div>
                <p className="text-sm mb-1 text-muted-foreground">Admin Transaksi</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                    {transaksi.user?.nama?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm font-medium">{transaksi.user?.nama || 'Sistem'}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ConfirmDialog 
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Proses Penyesuaian?"
        description="Stok sistem akan diubah mengikuti stok fisik. Tindakan ini tidak dapat dibatalkan."
        onConfirm={confirmAction}
        isLoading={processTransaksi.isPending}
      />
    </div>
  );
}
