'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDetailBarang, useDeleteBarang } from '@/lib/hooks/useBarang';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Edit, Trash, Package, Activity } from 'lucide-react';
import { format, subDays, isValid, parseISO } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

function safeFormatDate(value: string | null | undefined, fmt: string): string {
  if (!value) return '-';
  const date = parseISO(value);
  return isValid(date) ? format(date, fmt, { locale: localeId }) : '-';
}
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

export default function DetailBarangPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: barang, isLoading } = useDetailBarang(params.id);
  const deleteBarang = useDeleteBarang();

  const { data: historyData, isLoading: historyLoading } = useQuery({
    queryKey: ['mutasi-stok', params.id],
    queryFn: async () => {
      const start = format(subDays(new Date(), 30), 'yyyy-MM-dd');
      const end = format(new Date(), 'yyyy-MM-dd');
      const res = await api.get(`/laporan/mutasi-stok/${params.id}`, {
        params: { start_date: start, end_date: end }
      });
      return res.data.data;
    },
    enabled: !!params.id,
  });

  const handleDelete = () => {
    if (confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
      deleteBarang.mutate(params.id, {
        onSuccess: () => {
          router.push('/barang');
        },
      });
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Memuat data...</div>;
  }

  if (!barang) {
    return <div className="p-8 text-center text-destructive">Barang tidak ditemukan</div>;
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Detail Barang" 
        description={`Informasi lengkap untuk barang ${barang.kode}`} 
      >
        <div className="flex gap-2">
          <Link href={`/barang/${barang.id}/edit`}>
            <Button variant="outline">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
          <Button variant="destructive" onClick={handleDelete} disabled={deleteBarang.isPending}>
            <Trash className="w-4 h-4 mr-2" />
            Hapus
          </Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              Info Utama
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Kode Barang</p>
              <p className="font-semibold text-lg">{barang.kode}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Nama Barang</p>
              <p className="font-medium">{barang.nama}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Kategori</p>
              <Badge variant="outline" className="mt-1">{barang.kategori}</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Lokasi Rak</p>
              <p className="text-sm mt-1 font-medium">{barang.lokasi_rak || '-'}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Stok & Harga</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Stok Tersedia</p>
              <div className="flex items-center mt-1 gap-2">
                <span className="text-2xl font-bold">{barang.stok_saat_ini}</span>
                <span className="text-muted-foreground">{barang.satuan}</span>
                {barang.stok_saat_ini <= barang.stok_minimum && (
                  <Badge variant="destructive" className="ml-2">Stok Menipis</Badge>
                )}
              </div>
            </div>
            <div className="flex gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Stok Min.</p>
                <p className="font-medium">{barang.stok_minimum} {barang.satuan}</p>
              </div>
              <div className="border-l pl-4">
                <p className="text-sm text-muted-foreground">Stok Maks.</p>
                <p className="font-medium">{barang.stok_maksimum} {barang.satuan}</p>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">Harga Beli</p>
              <p className="font-medium">Rp {(barang.harga_beli ?? 0).toLocaleString('id-ID')}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Harga Jual</p>
              <p className="font-medium text-primary">Rp {(barang.harga_jual ?? 0).toLocaleString('id-ID')}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Histori Transaksi Terakhir
            </CardTitle>
            <CardDescription>5 transaksi terbaru terkait barang ini</CardDescription>
          </CardHeader>
          <CardContent>
            {historyLoading ? (
              <div className="text-sm text-muted-foreground text-center py-4">Memuat histori...</div>
            ) : historyData && historyData.length > 0 ? (
              <div className="space-y-6">
                {historyData.slice(0, 5).map((item: any, i: number) => (
                  <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-[-24px] before:w-px before:bg-border last:before:hidden">
                    <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-primary" />
                    <p className="text-sm font-medium">{item.jenis_transaksi}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {safeFormatDate(item.tanggal, 'dd MMM yyyy, HH:mm')}
                    </p>
                    <div className="mt-2 text-sm">
                      <span className={`font-medium ${item.jumlah > 0 ? 'text-emerald-500' : 'text-destructive'}`}>
                        {item.jumlah > 0 ? '+' : ''}{item.jumlah} {barang.satuan}
                      </span> 
                      <span className="text-muted-foreground ml-2 text-xs">{item.nomor_referensi}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground text-center py-4">Belum ada transaksi dalam 30 hari terakhir.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
