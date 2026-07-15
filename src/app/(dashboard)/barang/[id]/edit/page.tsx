'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormBarang, BarangFormValues } from '@/components/forms/FormBarang';
import { useUpdateBarang, useDetailBarang } from '@/lib/hooks/useBarang';
import { useRouter } from 'next/navigation';

export default function EditBarangPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: barang, isLoading: isLoadingInitial } = useDetailBarang(params.id);
  const updateBarang = useUpdateBarang();

  const onSubmit = (data: BarangFormValues) => {
    updateBarang.mutate({ id: params.id, data }, {
      onSuccess: () => {
        router.push(`/barang/${params.id}`);
      },
    });
  };

  if (isLoadingInitial) {
    return <div className="p-8 text-center text-muted-foreground">Memuat data...</div>;
  }

  if (!barang) {
    return <div className="p-8 text-center text-destructive">Barang tidak ditemukan</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader 
        title="Edit Barang" 
        description={`Mengubah data barang ${barang.kode}`} 
      />
      <Card>
        <CardContent className="pt-6">
          <FormBarang initialData={barang} onSubmit={onSubmit} isLoading={updateBarang.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
