'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormBarangKeluar, BarangKeluarFormValues } from '@/components/forms/FormBarangKeluar';
import { useCreateBarangKeluar } from '@/lib/hooks/useTransaction';
import { useRouter } from 'next/navigation';

export default function TambahBarangKeluarPage() {
  const router = useRouter();
  const createTransaksi = useCreateBarangKeluar();

  const onSubmit = (data: BarangKeluarFormValues) => {
    createTransaksi.mutate(data, {
      onSuccess: () => {
        router.push('/barang-keluar');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader 
        title="Input Barang Keluar" 
        description="Mencatat pengeluaran stok barang dari sistem." 
      />
      <Card>
        <CardContent className="pt-6">
          <FormBarangKeluar onSubmit={onSubmit} isLoading={createTransaksi.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
