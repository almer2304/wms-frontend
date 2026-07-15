'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

interface ActivityLog {
  id: number;
  user_id: number | null;
  modul: string;
  aksi: string;
  keterangan: string | null;
  created_at: string;
  user?: { id: number; nama: string; email: string } | null;
}

export default function LogAktivitasPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 20 });
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['logs', { page: pagination.pageIndex + 1, search }],
    queryFn: async () => {
      const res = await api.get('/logs', { params: { page: pagination.pageIndex + 1, search } });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });

  const columns: ColumnDef<ActivityLog>[] = [
    {
      accessorKey: 'created_at',
      header: 'Waktu',
      cell: ({ row }) => {
        try {
          return format(new Date(row.getValue('created_at')), 'dd MMM yyyy, HH:mm:ss', { locale: localeId });
        } catch(e) { return '-' }
      }
    },
    {
      id: 'user_nama',
      header: 'Pengguna',
      accessorFn: (row) => row.user?.nama || 'Sistem',
    },
    {
      accessorKey: 'modul',
      header: 'Modul',
      cell: ({ row }) => <span className="uppercase text-xs font-semibold">{row.getValue('modul')}</span>
    },
    {
      accessorKey: 'aksi',
      header: 'Aksi',
    },
    {
      accessorKey: 'keterangan',
      header: 'Keterangan',
      cell: ({ row }) => <span className="text-muted-foreground">{row.getValue('keterangan') || '-'}</span>
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Log Aktivitas Sistem" 
        description="Rekam jejak semua perubahan data di dalam sistem." 
        helpText="Halaman ini merekam semua interaksi atau perubahan data penting yang dilakukan oleh seluruh pengguna, berfungsi sebagai audit log sistem."
      />

      <DataTable
        columns={columns}
        data={data?.data || []}
        pageCount={data?.last_page || -1}
        pagination={pagination}
        onPaginationChange={setPagination}
        onSearch={setSearch}
        searchPlaceholder="Cari keterangan atau pengguna..."
        isLoading={isLoading}
      />
    </div>
  );
}
