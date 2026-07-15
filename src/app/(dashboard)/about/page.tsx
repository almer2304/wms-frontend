'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Truck, ArrowDownToLine, ArrowUpFromLine, Scale, ShieldAlert } from 'lucide-react';

export default function AboutPage() {
  const workflows = [
    {
      title: '1. Master Data',
      icon: Package,
      description: 'Langkah pertama adalah mendaftarkan Data Supplier dan Data Barang. Tanpa data master ini, Anda tidak bisa melakukan transaksi.',
      color: 'text-blue-500'
    },
    {
      title: '2. Penerimaan Barang',
      icon: ArrowDownToLine,
      description: 'Catat barang yang dikirim oleh Supplier melalui modul Barang Masuk. Stok akan otomatis bertambah setelah status diselesaikan.',
      color: 'text-emerald-500'
    },
    {
      title: '3. Pengeluaran Barang',
      icon: ArrowUpFromLine,
      description: 'Barang yang diambil dari gudang (untuk dijual atau dipakai) dicatat melalui Barang Keluar. Stok akan otomatis terpotong.',
      color: 'text-orange-500'
    },
    {
      title: '4. Stock Opname / Penyesuaian',
      icon: Scale,
      description: 'Lakukan audit rutin. Jika ada selisih jumlah fisik di lapangan dengan sistem, catat melalui Penyesuaian Stok agar jumlahnya akurat.',
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Tentang Aplikasi" 
        description="Informasi sistem dan panduan alur kerja (workflow) WMS Pro." 
        helpText="Halaman ini berisi ringkasan cara kerja dan informasi teknis terkait aplikasi."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" />
                Sistem Manajemen Gudang
              </CardTitle>
              <CardDescription>
                Warehouse Management System (WMS) Pro dirancang khusus untuk mempermudah pemantauan stok secara presisi, real-time, dan meminimalisir kesalahan manusia dalam operasional harian gudang.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                Sistem ini dilengkapi dengan berbagai fitur otomatisasi, mulai dari peringatan stok menipis (Minimum Stock Alert), pencatatan jejak audit (Audit Trail/Log Aktivitas), dan pembuatan laporan siap cetak berformat PDF dan Excel.
              </p>
              <p>
                <b>Versi Saat Ini:</b> v1.2.0 (Stable Release)
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold tracking-tight">Alur Kerja Standar (Workflow)</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Ikuti tahapan berikut agar pencatatan barang dalam sistem terstruktur dengan baik.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {workflows.map((item, idx) => (
              <Card key={idx} className="relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-16 h-16 bg-muted rounded-bl-full flex items-start justify-end p-3 opacity-50`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
