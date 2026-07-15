import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { PaginatedResponse, BarangMasuk, BarangKeluar, PenyesuaianStok } from '@/lib/types';
import { toast } from 'sonner';

// --- BARANG MASUK ---
export function useBarangMasuk(params: { page: number; search?: string; status?: string }) {
  return useQuery({
    queryKey: ['barang-masuk', params],
    queryFn: async () => {
      const res = await api.get<PaginatedResponse<BarangMasuk>>('/barang-masuk', { params });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useDetailBarangMasuk(id: string) {
  return useQuery({
    queryKey: ['barang-masuk', id],
    queryFn: async () => {
      const res = await api.get<{ data: BarangMasuk }>(`/barang-masuk/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreateBarangMasuk() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const payload = { ...data, details: data.items };
      delete payload.items;
      const res = await api.post('/barang-masuk', payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['barang-masuk'] });
      toast.success('Transaksi Barang Masuk berhasil ditambahkan');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan transaksi');
    },
  });
}

export function useProcessBarangMasuk() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.post(`/barang-masuk/${id}/commit`);
      return res.data;
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['barang-masuk'] });
      queryClient.invalidateQueries({ queryKey: ['barang-masuk', id] });
      toast.success('Transaksi berhasil diproses');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memproses transaksi');
    },
  });
}

// --- BARANG KELUAR ---
export function useBarangKeluar(params: { page: number; search?: string; status?: string }) {
  return useQuery({
    queryKey: ['barang-keluar', params],
    queryFn: async () => {
      const res = await api.get<PaginatedResponse<BarangKeluar>>('/barang-keluar', { params });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useDetailBarangKeluar(id: string) {
  return useQuery({
    queryKey: ['barang-keluar', id],
    queryFn: async () => {
      const res = await api.get<{ data: BarangKeluar }>(`/barang-keluar/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreateBarangKeluar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const payload = { ...data, details: data.items };
      delete payload.items;
      const res = await api.post('/barang-keluar', payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['barang-keluar'] });
      toast.success('Transaksi Barang Keluar berhasil ditambahkan');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan transaksi');
    },
  });
}

export function useProcessBarangKeluar() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.post(`/barang-keluar/${id}/commit`);
      return res.data;
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['barang-keluar'] });
      queryClient.invalidateQueries({ queryKey: ['barang-keluar', id] });
      toast.success('Transaksi berhasil diproses');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memproses transaksi');
    },
  });
}

// --- PENYESUAIAN STOK ---
export function usePenyesuaianStok(params: { page: number; search?: string; status?: string }) {
  return useQuery({
    queryKey: ['penyesuaian-stok', params],
    queryFn: async () => {
      const res = await api.get<PaginatedResponse<PenyesuaianStok>>('/penyesuaian-stok', { params });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}

export function useDetailPenyesuaianStok(id: string) {
  return useQuery({
    queryKey: ['penyesuaian-stok', id],
    queryFn: async () => {
      const res = await api.get<{ data: PenyesuaianStok }>(`/penyesuaian-stok/${id}`);
      return res.data.data;
    },
    enabled: !!id,
  });
}

export function useCreatePenyesuaianStok() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const payload = { ...data, details: data.items };
      delete payload.items;
      const res = await api.post('/penyesuaian-stok', payload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['penyesuaian-stok'] });
      toast.success('Penyesuaian Stok berhasil ditambahkan');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal menambahkan penyesuaian');
    },
  });
}

export function useProcessPenyesuaianStok() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.post(`/penyesuaian-stok/${id}/commit`);
      return res.data;
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['penyesuaian-stok'] });
      queryClient.invalidateQueries({ queryKey: ['penyesuaian-stok', id] });
      toast.success('Penyesuaian berhasil diproses');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Gagal memproses penyesuaian');
    },
  });
}
