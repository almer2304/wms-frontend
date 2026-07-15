'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormPenyesuaianStok, PenyesuaianStokFormValues } from '@/components/forms/FormPenyesuaianStok';
import { useCreatePenyesuaianStok } from '@/lib/hooks/useTransaction';
import { useRouter } from 'next/navigation';

export default function TambahPenyesuaianStokPage() {
  const router = useRouter();
  const createTransaksi = useCreatePenyesuaianStok();

  const onSubmit = (data: PenyesuaianStokFormValues) => {
    createTransaksi.mutate(data, {
      onSuccess: () => {
        router.push('/penyesuaian-stok');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader 
        title="Input Penyesuaian Stok" 
        description="Melakukan pencatatan selisih antara stok sistem dan fisik." 
      />
      <Card>
        <CardContent className="pt-6">
          <FormPenyesuaianStok onSubmit={onSubmit} isLoading={createTransaksi.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
