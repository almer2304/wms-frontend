'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardSummary, useDashboardChart, useDashboardLowStock } from '@/lib/hooks/useDashboard';
import { Package, AlertTriangle, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { data: summary, isLoading: loadingSummary, isError: errorSummary } = useDashboardSummary();
  const { data: chartData, isLoading: loadingChart, isError: errorChart } = useDashboardChart();
  const { data: lowStockItems, isLoading: loadingLowStock, isError: errorLowStock } = useDashboardLowStock();

  const isAnyError = errorSummary || errorChart || errorLowStock;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard" 
        description="Ringkasan aktivitas dan status inventaris gudang Anda." 
      />

      {isAnyError && (
        <div className="bg-destructive/15 text-destructive p-4 rounded-md border border-destructive/20 text-sm">
          Gagal mengambil data dashboard. Pastikan koneksi backend aktif.
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard 
          title="Total Barang" 
          value={summary?.total_barang} 
          icon={Package} 
          isLoading={loadingSummary} 
        />
        <SummaryCard 
          title="Stok Kritis" 
          value={summary?.stok_kritis} 
          icon={AlertTriangle} 
          isLoading={loadingSummary} 
          valueColor="text-destructive"
        />
        <SummaryCard 
          title="Nilai Stok" 
          value={summary?.nilai_stok ? `Rp ${summary.nilai_stok.toLocaleString('id-ID')}` : undefined} 
          icon={DollarSign} 
          isLoading={loadingSummary} 
        />
        <SummaryCard 
          title="Transaksi Hari Ini" 
          value={summary?.transaksi_hari_ini ? `${summary.transaksi_hari_ini.masuk} Masuk / ${summary.transaksi_hari_ini.keluar} Keluar` : undefined} 
          icon={Activity} 
          isLoading={loadingSummary} 
        />
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        {/* Chart */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Pergerakan Stok (12 Bulan Terakhir)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            {loadingChart ? (
              <Skeleton className="w-full h-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData || []} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                  <XAxis dataKey="bulan" className="text-xs" tickLine={false} axisLine={false} />
                  <YAxis className="text-xs" tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--background)' }}
                  />
                  <Legend iconType="circle" />
                  <Line type="monotone" name="Barang Masuk" dataKey="masuk" stroke="#10b981" strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" name="Barang Keluar" dataKey="keluar" stroke="#ef4444" strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Low Stock Table */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Stok Terendah</CardTitle>
          </CardHeader>
          <CardContent>
            {loadingLowStock ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-10 w-full" />)}
              </div>
            ) : !lowStockItems?.length ? (
              <div className="flex h-40 items-center justify-center text-muted-foreground">
                Tidak ada barang dengan stok kritis
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode</TableHead>
                    <TableHead>Nama Barang</TableHead>
                    <TableHead className="text-right">Stok</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium text-xs">{item.kode}</TableCell>
                      <TableCell className="text-sm truncate max-w-[120px]">{item.nama}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="destructive" className="ml-auto">
                          {item.stok_saat_ini} {item.satuan}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon, isLoading, valueColor }: any) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-7 w-20" />
        ) : (
          <div className={`text-2xl font-bold ${valueColor || ''}`}>
            {value !== undefined ? value : '-'}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
