'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DatePickerWithRange } from '@/components/shared/DateRangePicker';
import { useReport } from '@/lib/hooks/useReport';
import { FileUp, FileDown, TrendingUp, TrendingDown, Package, Activity } from 'lucide-react';
import { format, subMonths } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import { DateRange } from 'react-day-picker';
import { exportToExcel, exportToPDF } from '@/lib/utils/export';
import { DataTable } from '@/components/shared/DataTable';
import { ColumnDef } from '@tanstack/react-table';
import { toast } from 'sonner';

export default function LaporanPage() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subMonths(new Date(), 1),
    to: new Date()
  });
  const [activeTab, setActiveTab] = useState<'barang-masuk' | 'barang-keluar'>('barang-masuk');

  const { data: reportData, isLoading } = useReport(activeTab, {
    startDate: dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : undefined,
    endDate: dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : undefined,
  });

  const handleExportExcel = () => {
    if (!reportData || reportData.length === 0) {
      toast.error('Tidak ada data untuk diekspor');
      return;
    }
    exportToExcel(reportData, `Laporan_${activeTab}_${format(new Date(), 'yyyyMMdd')}`);
    toast.success('Laporan berhasil diekspor ke Excel');
  };

  const handleExportPDF = () => {
    if (!reportData || reportData.length === 0) {
      toast.error('Tidak ada data untuk diekspor');
      return;
    }

    let columns: string[] = [];
    let tableData: any[][] = [];
    let title = '';

    if (activeTab === 'barang-masuk') {
      title = 'Laporan Barang Masuk';
      columns = ['No. Referensi', 'Tanggal', 'Supplier', 'Total Nilai', 'Status'];
      tableData = reportData.map((d: any) => {
        let tgl = '-';
        try { tgl = format(new Date(d.tanggal_masuk), 'dd MMM yyyy'); } catch {}
        return [
          d.nomor_referensi,
          tgl,
          d.supplier?.nama || '-',
          `Rp ${(d.total_nilai || 0).toLocaleString('id-ID')}`,
          (d.status || '').toUpperCase()
        ];
      });
    } else {
      title = 'Laporan Barang Keluar';
      columns = ['No. Referensi', 'Tanggal', 'Jenis', 'Total Nilai', 'Status'];
      tableData = reportData.map((d: any) => {
        let tgl = '-';
        try { tgl = format(new Date(d.tanggal_keluar), 'dd MMM yyyy'); } catch {}
        return [
          d.nomor_referensi,
          tgl,
          d.jenis || '-',
          `Rp ${(d.total_nilai || 0).toLocaleString('id-ID')}`,
          (d.status || '').toUpperCase()
        ];
      });
    }

    exportToPDF(columns, tableData, title, `Laporan_${activeTab}_${format(new Date(), 'yyyyMMdd')}`);
    toast.success('Laporan berhasil diekspor ke PDF');
  };

  const columnsMasuk: ColumnDef<any>[] = [
    { accessorKey: 'nomor_referensi', header: 'No. Referensi' },
    { 
      accessorKey: 'tanggal_masuk', 
      header: 'Tanggal',
      cell: ({ row }) => {
        try { return format(new Date(row.getValue('tanggal_masuk')), 'dd MMM yyyy', { locale: localeId }); }
        catch { return '-'; }
      }
    },
    { accessorFn: (row) => row.supplier?.nama || '-', id: 'supplier', header: 'Supplier' },
    { 
      accessorKey: 'total_nilai', 
      header: 'Total Nilai',
      cell: ({ row }) => `Rp ${((row.getValue('total_nilai') as number) || 0).toLocaleString('id-ID')}`
    },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <span>{(row.getValue('status') as string)?.toUpperCase()}</span> }
  ];

  const columnsKeluar: ColumnDef<any>[] = [
    { accessorKey: 'nomor_referensi', header: 'No. Referensi' },
    { 
      accessorKey: 'tanggal_keluar', 
      header: 'Tanggal',
      cell: ({ row }) => {
        try { return format(new Date(row.getValue('tanggal_keluar')), 'dd MMM yyyy', { locale: localeId }); }
        catch { return '-'; }
      }
    },
    { accessorKey: 'jenis', header: 'Jenis', cell: ({ row }) => <span className="capitalize">{row.getValue('jenis') || '-'}</span> },
    { 
      accessorKey: 'total_nilai', 
      header: 'Total Nilai',
      cell: ({ row }) => `Rp ${((row.getValue('total_nilai') as number) || 0).toLocaleString('id-ID')}`
    },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <span>{(row.getValue('status') as string)?.toUpperCase()}</span> }
  ];

  // Hitung summary
  const totalTransaksi = reportData?.length || 0;
  const totalNilai = reportData?.reduce((sum: number, r: any) => sum + Number(r.total_nilai || 0), 0) || 0;

  return (
    <div className="space-y-6 flex flex-col h-full">
      <PageHeader 
        title="Laporan Transaksi" 
        description="Pusat laporan aktivitas pergudangan." 
        helpText="Halaman ini menyediakan laporan lengkap terkait riwayat keluar masuknya barang beserta nilai transaksinya dalam rentang waktu yang dapat ditentukan. Data ini dapat Anda ekspor ke format Excel atau PDF."
      />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">Periode:</span>
          <DatePickerWithRange date={dateRange} setDate={setDateRange} />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleExportExcel} disabled={isLoading || totalTransaksi === 0}>
            <FileDown className="w-4 h-4 mr-2" />
            Excel
          </Button>
          <Button variant="outline" onClick={handleExportPDF} disabled={isLoading || totalTransaksi === 0}>
            <FileUp className="w-4 h-4 mr-2" />
            PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Dokumen / Transaksi</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTransaksi}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTransaksi} transaksi</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Nilai (Rp)</CardTitle>
            {activeTab === 'barang-masuk' ? <TrendingUp className="h-4 w-4 text-emerald-500" /> : <TrendingDown className="h-4 w-4 text-destructive" />}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp {totalNilai.toLocaleString('id-ID')}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs 
        value={activeTab} 
        onValueChange={(v) => setActiveTab(v as 'barang-masuk' | 'barang-keluar')} 
        className="w-full flex-1 flex flex-col"
      >
        <TabsList className="w-full justify-start grid w-fit grid-cols-2">
          <TabsTrigger value="barang-masuk">Barang Masuk</TabsTrigger>
          <TabsTrigger value="barang-keluar">Barang Keluar</TabsTrigger>
        </TabsList>
        <TabsContent value="barang-masuk" className="mt-4 flex-1">
            <DataTable
              columns={columnsMasuk}
              data={reportData || []}
              pageCount={1}
              pagination={{ pageIndex: 0, pageSize: 100 }}
              onPaginationChange={() => {}}
              isLoading={isLoading}
            />
        </TabsContent>
        <TabsContent value="barang-keluar" className="mt-4 flex-1">
            <DataTable
              columns={columnsKeluar}
              data={reportData || []}
              pageCount={1}
              pagination={{ pageIndex: 0, pageSize: 100 }}
              onPaginationChange={() => {}}
              isLoading={isLoading}
            />
        </TabsContent>
      </Tabs>
    </div>
  );
}
