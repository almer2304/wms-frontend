import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { api } from '@/lib/api';

export function useReport(type: 'barang-masuk' | 'barang-keluar' | 'stok' | 'mutasi', params: { startDate?: string; endDate?: string; barangId?: string }) {
  return useQuery({
    queryKey: ['report', type, params],
    queryFn: async () => {
      const apiParams = {
        start_date: params.startDate,
        end_date: params.endDate
      };
      const endpoint = type === 'mutasi' && params.barangId 
        ? `/laporan/mutasi-stok/${params.barangId}` 
        : `/laporan/${type === 'stok' ? 'stok-saat-ini' : type}`;
        
      const res = await api.get(endpoint, { params: apiParams });
      return res.data.data;
    },
    placeholderData: keepPreviousData,
  });
}
