'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Barang } from '@/lib/types';

const KATEGORI_OPTIONS = [
  'Material Dasar',
  'Material Aksesoris',
  'Elektronik',
  'Pakaian',
  'Makanan & Minuman',
  'Furnitur',
  'Peralatan',
  'Lainnya',
];

const SATUAN_OPTIONS = ['Pcs', 'Box', 'Kg', 'Liter', 'Meter', 'Unit', 'Set', 'Lusin', 'Karton'];

const barangSchema = z.object({
  kode: z.string().min(1, 'Kode harus diisi'),
  nama: z.string().min(1, 'Nama harus diisi'),
  kategori: z.string().min(1, 'Kategori harus diisi'),
  satuan: z.string().min(1, 'Satuan harus diisi'),
  stok_minimum: z.coerce.number().min(0, 'Minimal 0'),
  stok_maksimum: z.coerce.number().min(0, 'Minimal 0'),
  harga_beli: z.coerce.number().min(0, 'Minimal 0'),
  harga_jual: z.coerce.number().min(0, 'Minimal 0'),
  stok_saat_ini: z.coerce.number().min(0, 'Minimal 0').optional(),
  lokasi_rak: z.string().optional(),
});

export type BarangFormValues = z.infer<typeof barangSchema>;

interface FormBarangProps {
  initialData?: Barang;
  onSubmit: (data: BarangFormValues) => void;
  isLoading: boolean;
}

const selectClass =
  'flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30';

export function FormBarang({ initialData, onSubmit, isLoading }: FormBarangProps) {
  const form = useForm<BarangFormValues>({
    resolver: zodResolver(barangSchema) as any,
    defaultValues: {
      kode: initialData?.kode || '',
      nama: initialData?.nama || '',
      kategori: initialData?.kategori || '',
      satuan: initialData?.satuan || 'Pcs',
      stok_minimum: initialData?.stok_minimum || 0,
      stok_maksimum: initialData?.stok_maksimum || 0,
      harga_beli: initialData?.harga_beli || 0,
      harga_jual: initialData?.harga_jual || 0,
      stok_saat_ini: initialData?.stok_saat_ini || 0,
      lokasi_rak: initialData?.lokasi_rak || '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="kode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kode Barang</FormLabel>
                <FormControl>
                  <Input placeholder="BRG-001" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="nama"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Barang</FormLabel>
                <FormControl>
                  <Input placeholder="Nama Barang" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="kategori"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    disabled={isLoading}
                    className={selectClass}
                  >
                    <option value="">Pilih Kategori</option>
                    {KATEGORI_OPTIONS.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="satuan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Satuan</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    disabled={isLoading}
                    className={selectClass}
                  >
                    {SATUAN_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="stok_minimum"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stok Minimum</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <p className="text-[0.8rem] text-muted-foreground mt-1">Batas peringatan agar barang segera di-restock.</p>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="stok_maksimum"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stok Maksimum</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <p className="text-[0.8rem] text-muted-foreground mt-1">Batas maksimal kapasitas penyimpanan.</p>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="stok_saat_ini"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stok Saat Ini</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <p className="text-[0.8rem] text-muted-foreground mt-1">Stok awal barang (jika ada).</p>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="harga_beli"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Harga Beli (Rp)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="harga_jual"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Harga Jual (Rp)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="lokasi_rak"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Lokasi Rak (Opsional)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Rak A-01" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => window.history.back()} disabled={isLoading}>
            Batal
          </Button>
          <Button type="submit" disabled={isLoading}>
            {initialData ? 'Simpan Perubahan' : 'Simpan Barang'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
