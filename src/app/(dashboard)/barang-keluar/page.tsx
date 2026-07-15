'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useBarangKeluar } from '@/lib/hooks/useTransaction';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { BarangKeluar } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

export default function BarangKeluarPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState('');

  const { data, isLoading } = useBarangKeluar({
    page: pagination.pageIndex + 1,
    search,
  });

  const columns: ColumnDef<BarangKeluar>[] = [
    {
      accessorKey: 'nomor_referensi',
      header: 'No. Referensi',
    },
    {
      accessorKey: 'tanggal_keluar',
      header: 'Tanggal',
      cell: ({ row }) => {
        try {
          return format(new Date(row.getValue('tanggal_keluar')), 'dd MMM yyyy', { locale: localeId });
        } catch { return '-'; }
      },
    },
    {
      accessorKey: 'jenis',
      header: 'Jenis',
      cell: ({ row }) => {
        const jenis = row.getValue('jenis') as string;
        return <span className="capitalize">{jenis || '-'}</span>;
      },
    },
    {
      accessorKey: 'total_nilai',
      header: 'Nilai Barang',
      cell: ({ row }) => {
        const val = row.getValue('total_nilai') as number;
        return `Rp ${(val || 0).toLocaleString('id-ID')}`;
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.getValue('status') as string;
        const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
          draft: 'secondary',
          selesai: 'default',
          batal: 'destructive',
        };
        return <Badge variant={variants[status] || 'outline'}>{status?.toUpperCase()}</Badge>;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex justify-end pr-2">
            <Link href={`/barang-keluar/${item.id}`}>
              <Button variant="ghost" size="sm">Detail</Button>
            </Link>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Barang Keluar" 
        description="Daftar pengeluaran barang ke berbagai tujuan." 
        helpText="Catat setiap pengeluaran barang di halaman ini agar stok otomatis berkurang. Barang yang keluar dapat ditujukan untuk penjualan, pemakaian internal, atau retur."
      >
        <Link href="/barang-keluar/tambah">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Pengeluaran Baru
          </Button>
        </Link>
      </PageHeader>

      <DataTable
        columns={columns}
        data={data?.data || []}
        pageCount={data?.last_page || -1}
        pagination={pagination}
        onPaginationChange={setPagination}
        onSearch={setSearch}
        searchPlaceholder="Cari nomor referensi atau tujuan..."
        isLoading={isLoading}
      />
    </div>
  );
}
