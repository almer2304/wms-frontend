'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useBarang } from '@/lib/hooks/useBarang';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Barang } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useDebounce } from '@/lib/hooks/useDebounce';

export default function BarangPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading } = useBarang({
    page: pagination.pageIndex + 1,
    search: debouncedSearch,
  });

  const columns: ColumnDef<Barang>[] = useMemo(() => [
    {
      accessorKey: 'kode',
      header: 'Kode',
    },
    {
      accessorKey: 'nama',
      header: 'Nama Barang',
    },
    {
      accessorKey: 'kategori',
      header: 'Kategori',
    },
    {
      accessorKey: 'stok_saat_ini',
      header: 'Stok',
      cell: ({ row }) => {
        const item = row.original;
        const isLow = item.stok_saat_ini <= item.stok_minimum;
        return (
          <Badge variant={isLow ? 'destructive' : 'secondary'}>
            {item.stok_saat_ini} {item.satuan}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'harga_jual',
      header: 'Harga Jual',
      cell: ({ row }) => {
        const amount = parseFloat(row.getValue('harga_jual'));
        const formatted = new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0,
        }).format(amount);
        return formatted;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex justify-end pr-2">
            <Link href={`/barang/${item.id}`}>
              <Button variant="ghost" size="sm">Detail</Button>
            </Link>
          </div>
        );
      },
    },
  ], []);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Data Barang" 
        description="Kelola daftar barang, kategori, dan harga." 
        helpText="Halaman ini digunakan untuk mengelola data master barang di gudang Anda. Anda dapat mendaftarkan barang baru, melihat stok, dan mengubah harga."
      >
        <Link href="/barang/tambah">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Tambah Barang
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
        searchPlaceholder="Cari nama atau kode barang..."
        isLoading={isLoading}
      />
    </div>
  );
}
