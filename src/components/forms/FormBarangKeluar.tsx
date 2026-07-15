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
import { useMemo } from 'react';

const selectClass =
  'flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30';

const formSchema = z.object({
  jenis: z.enum(['penjualan', 'pemakaian', 'transfer', 'retur']).default('penjualan'),
  nomor_referensi: z.string().min(3, 'Nomor referensi minimal 3 karakter'),
  tanggal_keluar: z.string().min(1, 'Tanggal harus diisi'),
  keterangan: z.string().optional(),
  items: z.array(z.object({
    barang_id: z.coerce.number().min(1, 'Barang harus dipilih'),
    jumlah: z.coerce.number().min(1, 'Minimal 1'),
    harga_satuan: z.coerce.number().min(0, 'Minimal 0'),
    subtotal: z.number().optional(),
  })).min(1, 'Minimal satu barang ditambahkan'),
});

export type BarangKeluarFormValues = z.infer<typeof formSchema>;

interface FormProps {
  onSubmit: (data: BarangKeluarFormValues) => void;
  isLoading: boolean;
}

export function FormBarangKeluar({ onSubmit, isLoading }: FormProps) {
  const { data: barangData } = useBarang({ page: 1 });
  const barangs = barangData?.data || [];

  const form = useForm<BarangKeluarFormValues>({
    resolver: zodResolver(formSchema) as any,
    defaultValues: {
      jenis: 'penjualan',
      nomor_referensi: '',
      tanggal_keluar: new Date().toISOString().split('T')[0],
      keterangan: '',
      items: [{ barang_id: 0, jumlah: 1, harga_satuan: 0, subtotal: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: 'items',
    control: form.control,
  });

  const watchItems = form.watch('items');
  const grandTotal = useMemo(() => {
    return watchItems.reduce((sum, item) => sum + ((item.jumlah || 0) * (item.harga_satuan || 0)), 0);
  }, [watchItems]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="nomor_referensi"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor Referensi</FormLabel>
                <FormControl>
                  <Input placeholder="OUT-001" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="jenis"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jenis Pengeluaran</FormLabel>
                <FormControl>
                  <select
                    {...field}
                    disabled={isLoading}
                    className={selectClass}
                  >
                    <option value="penjualan">Penjualan</option>
                    <option value="pemakaian">Pemakaian</option>
                    <option value="transfer">Transfer</option>
                    <option value="retur">Retur</option>
                  </select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tanggal_keluar"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tanggal Keluar</FormLabel>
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
              <FormLabel>Keterangan / Catatan</FormLabel>
              <FormControl>
                {/* @ts-ignore */}
                <Textarea placeholder="Catatan tambahan (opsional)" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="border rounded-md p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-lg">Daftar Barang</h3>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ barang_id: 0, jumlah: 1, harga_satuan: 0, subtotal: 0 })}
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Baris
            </Button>
          </div>

          <div className="space-y-3">
            {fields.map((field, index) => {
              const selectedBarangId = watchItems[index]?.barang_id;
              const maxStock = barangs.find(b => b.id === selectedBarangId)?.stok_saat_ini ?? undefined;
              const isOverStock = maxStock !== undefined && watchItems[index]?.jumlah > maxStock;

              return (
                <div key={field.id} className="flex flex-col md:flex-row gap-3 items-start md:items-end p-3 border rounded-md bg-muted/20">
                  <div className="flex-1 w-full">
                    <FormField
                      control={form.control}
                      name={`items.${index}.barang_id`}
                      render={({ field: f }) => (
                        <FormItem>
                          {index === 0 && <FormLabel>Barang</FormLabel>}
                          <FormControl>
                            <select
                              value={f.value ? f.value.toString() : ''}
                              onChange={e => {
                                const val = parseInt(e.target.value) || 0;
                                f.onChange(val);
                                const selectedBarang = barangs.find(b => b.id === val);
                                if (selectedBarang) {
                                  form.setValue(`items.${index}.harga_satuan`, selectedBarang.harga_jual);
                                }
                              }}
                              disabled={isLoading}
                              className={selectClass}
                            >
                              <option value="">Pilih Barang...</option>
                              {barangs.map(b => (
                                <option key={b.id} value={b.id.toString()}>
                                  {b.nama} (Stok: {b.stok_saat_ini} {b.satuan})
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-full md:w-32 shrink-0">
                    <FormField
                      control={form.control}
                      name={`items.${index}.jumlah`}
                      render={({ field: f }) => (
                        <FormItem>
                          {index === 0 && <FormLabel>Jumlah</FormLabel>}
                          <FormControl>
                            <Input
                              type="number"
                              min={1}
                              max={maxStock}
                              className={isOverStock ? 'border-destructive focus-visible:ring-destructive' : ''}
                              {...f}
                              disabled={isLoading || !selectedBarangId}
                            />
                          </FormControl>
                          {isOverStock && <p className="text-xs text-destructive mt-1">Melebihi stok ({maxStock})</p>}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-full md:w-48 shrink-0">
                    <FormField
                      control={form.control}
                      name={`items.${index}.harga_satuan`}
                      render={({ field: f }) => (
                        <FormItem>
                          {index === 0 && <FormLabel>Harga Satuan</FormLabel>}
                          <FormControl>
                            <Input type="number" min={0} {...f} disabled={isLoading} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="w-full md:w-[150px] shrink-0 pb-2 md:pb-3 font-semibold text-right">
                    Rp {((watchItems[index]?.jumlah || 0) * (watchItems[index]?.harga_satuan || 0)).toLocaleString('id-ID')}
                  </div>
                  <div className="pb-2 md:pb-0">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => remove(index)}
                      disabled={fields.length === 1 || isLoading}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end items-center pt-4 border-t">
            <span className="font-medium mr-4">Total Nilai Keluar:</span>
            <span className="text-xl font-bold text-primary">Rp {grandTotal.toLocaleString('id-ID')}</span>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => window.history.back()} disabled={isLoading}>
            Batal
          </Button>
          <Button type="submit" disabled={isLoading}>
            Simpan Transaksi
          </Button>
        </div>
      </form>
    </Form>
  );
}
