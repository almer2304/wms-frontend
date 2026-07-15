'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormBarang, BarangFormValues } from '@/components/forms/FormBarang';
import { useCreateBarang } from '@/lib/hooks/useBarang';
import { useRouter } from 'next/navigation';

export default function TambahBarangPage() {
  const router = useRouter();
  const createBarang = useCreateBarang();

  const onSubmit = (data: BarangFormValues) => {
    createBarang.mutate(data, {
      onSuccess: () => {
        router.push('/barang');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader 
        title="Tambah Barang Baru" 
        description="Masukkan detail informasi barang ke dalam sistem." 
      />
      <Card>
        <CardContent className="pt-6">
          <FormBarang onSubmit={onSubmit} isLoading={createBarang.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
