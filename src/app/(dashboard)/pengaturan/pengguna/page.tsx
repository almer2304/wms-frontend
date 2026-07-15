'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { useQuery, keepPreviousData, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { User as UserType } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { ShieldAlert, User as UserIcon, Lock, MoreHorizontal } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

const userSchema = z.object({
  nama: z.string().min(1, 'Nama wajib diisi'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  peran: z.enum(['admin', 'staff']),
});
type UserFormValues = z.infer<typeof userSchema>;

export default function PenggunaPage() {
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: { nama: '', email: '', password: '', peran: 'staff' }
  });

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['users', { page: pagination.pageIndex + 1, search }],
    queryFn: async () => {
      const res = await api.get('/users', { params: { page: pagination.pageIndex + 1, search } });
      return res.data.data; // assuming PaginatedResponse
    },
    placeholderData: keepPreviousData,
  });

  const createUser = useMutation({
    mutationFn: async (data: UserFormValues) => {
      await api.post('/users', data);
    },
    onSuccess: () => {
      toast.success('Pengguna berhasil ditambahkan');
      setIsOpen(false);
      form.reset();
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan pengguna');
    }
  });

  const toggleStatus = async (id: number, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'aktif' ? 'nonaktif' : 'aktif';
      await api.put(`/users/${id}/status`, { status: newStatus });
      toast.success(`Status berhasil diubah menjadi ${newStatus}`);
      refetch();
    } catch (error: any) {
      toast.error('Gagal mengubah status');
    }
  };

  const columns: ColumnDef<UserType>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama Pengguna',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
            {(row.original.nama || '?').charAt(0).toUpperCase()}
          </div>
          <span className="font-medium inline-block max-w-[150px] truncate">{row.getValue('nama')}</span>
        </div>
      )
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'peran',
      header: 'Role',
      cell: ({ row }) => {
        const role = row.getValue('peran') as string;
        return (
          <div className="flex items-center gap-1.5">
            {role === 'admin' ? <ShieldAlert className="w-4 h-4 text-primary" /> : <UserIcon className="w-4 h-4 text-muted-foreground" />}
            <span className="capitalize">{role}</span>
          </div>
        );
      }
    },
    {
      accessorKey: 'status_aktif',
      header: 'Status',
      cell: ({ row }) => {
        const isActive = row.getValue('status_aktif');
        return <Badge variant={isActive ? 'default' : 'secondary'}>{isActive ? 'AKTIF' : 'NONAKTIF'}</Badge>;
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Terdaftar Sejak',
      cell: ({ row }) => {
        try {
          return format(new Date(row.getValue('created_at')), 'dd MMM yyyy', { locale: localeId });
        } catch(e) { return '-' }
      }
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => {}}>
                  <Lock className="w-4 h-4 mr-2" />
                  Reset Password
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => toggleStatus(item.id, item.status_aktif ? 'aktif' : 'nonaktif')}
                  className={item.status_aktif ? 'text-destructive focus:bg-destructive/10' : 'text-emerald-600 focus:bg-emerald-600/10'}
                >
                  {item.status_aktif ? 'Nonaktifkan' : 'Aktifkan'} User
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Manajemen Pengguna" 
        description="Kelola akun staff dan admin." 
        helpText="Halaman ini digunakan untuk mengelola akun pengguna aplikasi WMS. Anda dapat menambahkan pengguna baru, mereset kata sandi, dan menonaktifkan pengguna."
      >
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>Tambah Pengguna Baru</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Pengguna Baru</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => createUser.mutate(data))} className="space-y-4">
                <FormField
                  control={form.control}
                  name="nama"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl><Input type="email" placeholder="john@example.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl><Input type="password" placeholder="Minimal 6 karakter" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="peran"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role</FormLabel>
                      <FormControl>
                        <select
                          {...field}
                          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                          <option value="admin">admin</option>
                          <option value="staff">staff</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={createUser.isPending}>
                    {createUser.isPending ? 'Menyimpan...' : 'Simpan Pengguna'}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </PageHeader>

      <DataTable
        columns={columns}
        data={data?.data || []}
        pageCount={data?.last_page || -1}
        pagination={pagination}
        onPaginationChange={setPagination}
        onSearch={setSearch}
        searchPlaceholder="Cari nama atau email..."
        isLoading={isLoading}
      />
    </div>
  );
}
