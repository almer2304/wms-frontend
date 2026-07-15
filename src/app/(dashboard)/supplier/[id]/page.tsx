'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useDetailSupplier } from '@/lib/hooks/useSupplier';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Edit, Truck, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { id as localeId } from 'date-fns/locale';

export default function DetailSupplierPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: supplier, isLoading } = useDetailSupplier(params.id);

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground">Memuat data...</div>;
  }

  if (!supplier) {
    return <div className="p-8 text-center text-destructive">Supplier tidak ditemukan</div>;
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Detail Supplier" 
        description={`Informasi lengkap mitra kerja ${supplier.kode}`} 
      >
        <Link href={`/supplier/${supplier.id}/edit`}>
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </Link>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 border-t-4 border-t-primary">
          <CardHeader>
            <CardTitle className="text-xl">{supplier.nama}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Badge variant={(supplier as any).status === 'aktif' ? 'default' : 'secondary'}>
                {(supplier as any).status?.toUpperCase() ?? 'AKTIF'}
              </Badge>
              <span className="text-xs">{supplier.kode}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Telepon</p>
                <p className="font-medium text-sm">{supplier.telepon || '-'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="font-medium text-sm">{supplier.email || '-'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
              <div>
                <p className="text-xs text-muted-foreground">Alamat</p>
                <p className="font-medium text-sm">{supplier.alamat || '-'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Histori Pengiriman Terakhir
            </CardTitle>
            <CardDescription>Barang masuk dari supplier ini</CardDescription>
          </CardHeader>
          <CardContent>
            {/* INI BISA DI GANTI DENGAN CALL API KE /supplier/:id/history JIKA ADA */}
            <div className="space-y-6">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 text-primary rounded-full">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Barang Masuk (BM-00{i+1})</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(), 'dd MMMM yyyy', { locale: localeId })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {['Selesai', 'Pending', 'Selesai'][i]}
                    </Badge>
                    <p className="font-semibold text-primary">Rp 5.{(3-i)}00.000</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
