import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DashboardSummary, StokMovementChart, Barang } from '@/lib/types';

export function useDashboardSummary() {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: async () => {
      const res = await api.get<{ data: DashboardSummary }>('/laporan/dashboard');
      return res.data.data;
    },
  });
}

export function useDashboardChart() {
  return useQuery({
    queryKey: ['dashboard', 'chart'],
    queryFn: async () => {
      const res = await api.get<{ data: StokMovementChart[] }>('/laporan/grafik');
      return res.data.data;
    },
  });
}

export function useDashboardLowStock() {
  return useQuery({
    queryKey: ['dashboard', 'low-stock'],
    queryFn: async () => {
      // Mengambil barang dengan stok terendah atau di bawah batas minimum (di limit 5)
      const res = await api.get<{ data: Barang[] }>('/laporan/stok-saat-ini');
      return res.data.data.slice(0, 5);
    },
  });
}
