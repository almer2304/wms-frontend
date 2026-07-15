'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { FormSupplier, SupplierFormValues } from '@/components/forms/FormSupplier';
import { useCreateSupplier } from '@/lib/hooks/useSupplier';
import { useRouter } from 'next/navigation';

export default function TambahSupplierPage() {
  const router = useRouter();
  const createSupplier = useCreateSupplier();

  const onSubmit = (data: SupplierFormValues) => {
    createSupplier.mutate(data, {
      onSuccess: () => {
        router.push('/supplier');
      },
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader 
        title="Tambah Supplier Baru" 
        description="Daftarkan mitra atau pemasok baru." 
      />
      <Card>
        <CardContent className="pt-6">
          <FormSupplier onSubmit={onSubmit} isLoading={createSupplier.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
