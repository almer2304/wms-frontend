import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { PaginatedResponse, Barang } from '@/lib/types';
import { toast } from 'sonner';

export function useBarang(params: { page: number; search?: string; kategori?: string }) {
  return useQuery({
    queryKey: ['barang', params],
    queryFn: async () => {
      const res = await api.get<PaginatedResponse<Barang>>('/barang', { params });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useDetailBarang(id: string) {
  return useQuery({
    queryKey: ['barang', id],
    queryFn: async () => {
      const res = await api.get<{ data: Barang }>(`/barang/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreateBarang() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Barang>) => {
      const res = await api.post('/barang', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['barang'] });
      toast.success('Barang berhasil ditambahkan');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan barang');
    },
  });
}

export function useUpdateBarang() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Barang> }) => {
      const res = await api.put(`/barang/${id}`, data);
      return res.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['barang'] });
      queryClient.invalidateQueries({ queryKey: ['barang', variables.id] });
      toast.success('Barang berhasil diperbarui');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memperbarui barang');
    },
  });
}

export function useDeleteBarang() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/barang/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['barang'] });
      toast.success('Barang berhasil dihapus');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menghapus barang');
    },
  });
}
