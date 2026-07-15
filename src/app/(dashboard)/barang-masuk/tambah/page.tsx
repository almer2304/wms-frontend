'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormBarangMasuk, BarangMasukFormValues } from '@/components/forms/FormBarangMasuk';
import { useCreateBarangMasuk } from '@/lib/hooks/useTransaction';
import { useRouter } from 'next/navigation';

export default function TambahBarangMasukPage() {
  const router = useRouter();
  const createTransaksi = useCreateBarangMasuk();

  const onSubmit = (data: BarangMasukFormValues) => {
    createTransaksi.mutate(data, {
      onSuccess: () => {
        router.push('/barang-masuk');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader 
        title="Input Barang Masuk" 
        description="Mencatat penerimaan barang baru dari supplier." 
      />
      <Card>
        <CardContent className="pt-6">
          <FormBarangMasuk onSubmit={onSubmit} isLoading={createTransaksi.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
