'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useSupplier } from '@/lib/hooks/useSupplier';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { Supplier } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function SupplierPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState('');

  const { data, isLoading } = useSupplier({
    page: pagination.pageIndex + 1,
    search,
  });

  const columns: ColumnDef<Supplier>[] = [
    {
      accessorKey: 'kode',
      header: 'Kode',
    },
    {
      accessorKey: 'nama',
      header: 'Nama Supplier',
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => row.getValue('email') || '-',
    },
    {
      accessorKey: 'telepon',
      header: 'Telepon',
      cell: ({ row }) => row.getValue('telepon') || '-',
    },

    {
      id: 'actions',
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex justify-end pr-2">
            <Link href={`/supplier/${item.id}`}>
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
        title="Data Supplier" 
        description="Kelola mitra dan pemasok barang." 
        helpText="Halaman ini berisi daftar seluruh supplier atau penyuplai barang. Anda dapat mendaftarkan nama perusahaan, narahubung (PIC), beserta kontaknya."
      >
        <Link href="/supplier/tambah">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Tambah Supplier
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
        searchPlaceholder="Cari nama atau kode supplier..."
        isLoading={isLoading}
      />
    </div>
  );
}
