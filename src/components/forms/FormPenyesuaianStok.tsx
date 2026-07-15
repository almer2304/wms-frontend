'use client';

import { useForm, useFieldArray } from 'react-hook-form';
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
import { Textarea } from '@/components/ui/textarea';
import { useBarang } from '@/lib/hooks/useBarang';
import { Plus, Trash2 } from 'lucide-react';

const selectClass =
  'flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30';


const formSchema = z.object({
  tanggal_penyesuaian: z.string().min(1, 'Tanggal harus diisi'),
  nomor_referensi: z.string().min(3, 'Nomor referensi minimal 3 karakter'),
  keterangan: z.string().optional(),
  items: z.array(z.object({
    barang_id: z.coerce.number().min(1, 'Barang harus dipilih'),
    stok_sistem: z.coerce.number(),
    stok_fisik: z.coerce.number().min(0, 'Minimal 0'),
    selisih: z.number().optional(),
    keterangan: z.string().optional(),
  })).min(1, 'Minimal satu barang ditambahkan'),
});

export type PenyesuaianStokFormValues = z.infer<typeof formSchema>;

interface FormProps {
  onSubmit: (data: PenyesuaianStokFormValues) => void;
  isLoading: boolean;
}

export function FormPenyesuaianStok({ onSubmit, isLoading }: FormProps) {
  const { data: barangData } = useBarang({ page: 1 });
  const barangs = barangData?.data || [];

  const form = useForm<PenyesuaianStokFormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      tanggal_penyesuaian: new Date().toISOString().split('T')[0],
      nomor_referensi: '',
      keterangan: '',
      items: [{ barang_id: 0, stok_sistem: 0, stok_fisik: 0, selisih: 0, keterangan: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: 'items',
    control: form.control,
  });

  const watchItems = form.watch('items');

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="nomor_referensi"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor Referensi</FormLabel>
                <FormControl>
                  <Input placeholder="ADJ-001" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tanggal_penyesuaian"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tanggal Penyesuaian</FormLabel>
                <FormControl>
                  <Input type="date" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="keterangan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Keterangan Umum / Alasan Stock Opname</FormLabel>
              <FormControl>
                <Textarea placeholder="Misal: Stock Opname Akhir Bulan" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="border rounded-md p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">Daftar Barang yang Disesuaikan</h3>
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              onClick={() => append({ barang_id: 0, stok_sistem: 0, stok_fisik: 0, selisih: 0, keterangan: '' })}
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Baris
            </Button>
          </div>
          
          <div className="space-y-4">
            {fields.map((field, index) => {
              const selectedBarangId = watchItems[index]?.barang_id;
              const stokSistem = watchItems[index]?.stok_sistem || 0;
              const stokFisik = watchItems[index]?.stok_fisik || 0;
              const selisih = stokFisik - stokSistem;

              return (
              <div key={field.id} className="flex flex-col gap-3 p-4 border rounded-md bg-muted/10 relative pb-10 md:pb-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name={`items.${index}.barang_id`}
                      render={({ field: f }) => (
                        <FormItem>
                          <FormLabel>Barang</FormLabel>
                          <FormControl>
                            <select
                              value={f.value ? f.value.toString() : ''}
                              onChange={e => {
                                const val = parseInt(e.target.value) || 0;
                                f.onChange(val);
                                const currentBarang = barangs.find(b => b.id === val);
                                if (currentBarang) {
                                  form.setValue(`items.${index}.stok_sistem`, currentBarang.stok_saat_ini);
                                }
                              }}
                              disabled={isLoading}
                              className={selectClass}
                            >
                              <option value="">Pilih Barang...</option>
                              {barangs.map(b => (
                                <option key={b.id} value={b.id.toString()}>
                                  {b.kode} - {b.nama} (Stok: {b.stok_saat_ini})
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-full md:w-32">
                    <FormItem>
                      <FormLabel>Stok Sistem</FormLabel>
                      <Input type="number" value={stokSistem} disabled className="bg-muted" />
                    </FormItem>
                  </div>
                  <div className="w-full md:w-32">
                    <FormField
                      control={form.control}
                      name={`items.${index}.stok_fisik`}
                      render={({ field: f }) => (
                        <FormItem>
                          <FormLabel>Stok Fisik</FormLabel>
                          <FormControl>
                            <Input type="number" min={0} {...f} disabled={isLoading || !selectedBarangId} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-full md:w-32">
                    <FormItem>
                      <FormLabel>Selisih</FormLabel>
                      <Input 
                        type="number" 
                        value={selisih} 
                        disabled 
                        className={`font-semibold ${selisih > 0 ? 'text-emerald-600' : selisih < 0 ? 'text-destructive' : ''}`} 
                      />
                    </FormItem>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1">
                    <FormField
                      control={form.control}
                      name={`items.${index}.keterangan`}
                      render={({ field: f }) => (
                        <FormItem>
                          <FormLabel>Keterangan Item Detail</FormLabel>
                          <FormControl>
                            <Input placeholder="Misal: Barang rusak, hilang" {...f} disabled={isLoading || !selectedBarangId} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Button 
                  type="button" 
                  variant="destructive" 
                  size="icon" 
                  className="absolute bottom-4 right-4 md:top-8 md:bottom-auto h-8 w-8"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1 || isLoading}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            )})}
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => window.history.back()} disabled={isLoading}>
            Batal
          </Button>
          <Button type="submit" disabled={isLoading}>
            Simpan Penyesuaian
          </Button>
        </div>
      </form>
    </Form>
  );
}
