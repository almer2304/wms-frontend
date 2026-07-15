import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { PaginatedResponse, Supplier } from '@/lib/types';
import { toast } from 'sonner';

export function useSupplier(params: { page: number; search?: string; status?: string }) {
  return useQuery({
    queryKey: ['supplier', params],
    queryFn: async () => {
      const res = await api.get<PaginatedResponse<Supplier>>('/supplier', { params });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useDetailSupplier(id: string) {
  return useQuery({
    queryKey: ['supplier', id],
    queryFn: async () => {
      const res = await api.get<{ data: Supplier }>(`/supplier/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreateSupplier() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Supplier>) => {
      const res = await api.post('/supplier', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['supplier'] });
      toast.success('Supplier berhasil ditambahkan');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan supplier');
    },
  });
}

export function useUpdateSupplier() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Supplier> }) => {
      const res = await api.put(`/supplier/${id}`, data);
      return res.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['supplier'] });
      queryClient.invalidateQueries({ queryKey: ['supplier', variables.id] });
      toast.success('Supplier berhasil diperbarui');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memperbarui supplier');
    },
  });
}
