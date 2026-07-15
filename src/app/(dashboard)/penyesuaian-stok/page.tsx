'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { usePenyesuaianStok } from '@/lib/hooks/useTransaction';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { PenyesuaianStok } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

export default function PenyesuaianStokPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState('');

  const { data, isLoading } = usePenyesuaianStok({
    page: pagination.pageIndex + 1,
    search,
  });

  const columns: ColumnDef<PenyesuaianStok>[] = [
    {
      accessorKey: 'nomor_referensi',
      header: 'No. Referensi',
    },
    {
      accessorKey: 'tanggal_penyesuaian',
      header: 'Tanggal',
      cell: ({ row }) => {
        try {
          return format(new Date(row.getValue('tanggal_penyesuaian')), 'dd MMM yyyy', { locale: localeId });
        } catch { return '-'; }
      },
    },
    {
      accessorKey: 'keterangan',
      header: 'Keterangan',
      cell: ({ row }) => row.getValue('keterangan') || '-',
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
        return <Badge variant={variants[status] || 'outline'}>{status.toUpperCase()}</Badge>;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex justify-end pr-2">
            <Link href={`/penyesuaian-stok/${item.id}`}>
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
        title="Penyesuaian Stok (Stock Opname)" 
        description="Daftar rekapitulasi penyesuaian selisih stok." 
        helpText="Halaman ini digunakan untuk mencatat penyesuaian stok (stock opname). Gunakan fitur ini jika ada selisih antara stok di sistem dan stok fisik di gudang karena hilang, rusak, atau salah catat."
      >
        <Link href="/penyesuaian-stok/tambah">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Penyesuaian Baru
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
        searchPlaceholder="Cari nomor referensi atau alasan..."
        isLoading={isLoading}
      />
    </div>
  );
}
