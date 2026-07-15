'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormSupplier, SupplierFormValues } from '@/components/forms/FormSupplier';
import { useUpdateSupplier, useDetailSupplier } from '@/lib/hooks/useSupplier';
import { useRouter } from 'next/navigation';

export default function EditSupplierPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: supplier, isLoading: isLoadingInitial } = useDetailSupplier(params.id);
  const updateSupplier = useUpdateSupplier();

  const onSubmit = (data: SupplierFormValues) => {
    updateSupplier.mutate({ id: params.id, data }, {
      onSuccess: () => {
        router.push(`/supplier/${params.id}`);
      },
    });
  };

  if (isLoadingInitial) {
    return <div className="p-8 text-center text-muted-foreground">Memuat data...</div>;
  }

  if (!supplier) {
    return <div className="p-8 text-center text-destructive">Supplier tidak ditemukan</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader 
        title="Edit Supplier" 
        description={`Mengubah data supplier ${supplier.kode}`} 
      />
      <Card>
        <CardContent className="pt-6">
          <FormSupplier initialData={supplier} onSubmit={onSubmit} isLoading={updateSupplier.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
