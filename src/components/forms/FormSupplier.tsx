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
import { Supplier } from '@/lib/types';
import { Textarea } from '@/components/ui/textarea';

const supplierSchema = z.object({
  kode: z.string().min(1, 'Kode harus diisi'),
  nama: z.string().min(1, 'Nama harus diisi'),
  email: z.string().email('Email tidak valid').or(z.literal('')),
  telepon: z.string().optional(),
  kontak: z.string().optional(),
  rekening: z.string().optional(),
  alamat: z.string().optional(),
});

export type SupplierFormValues = z.infer<typeof supplierSchema>;

interface FormSupplierProps {
  initialData?: Supplier;
  onSubmit: (data: SupplierFormValues) => void;
  isLoading: boolean;
}

export function FormSupplier({ initialData, onSubmit, isLoading }: FormSupplierProps) {
  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema) as any,
    defaultValues: {
      kode: initialData?.kode || '',
      nama: initialData?.nama || '',
      email: initialData?.email || '',
      telepon: initialData?.telepon || '',
      kontak: initialData?.kontak || '',
      rekening: initialData?.rekening || '',
      alamat: initialData?.alamat || '',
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
                <FormLabel>Kode Supplier</FormLabel>
                <FormControl>
                  <Input placeholder="SUP-001" {...field} disabled={isLoading} />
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
                <FormLabel>Nama Perusahaan / Supplier</FormLabel>
                <FormControl>
                  <Input placeholder="PT Sukses Makmur" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="contact@suksesmakmur.com" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="telepon"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor Telepon</FormLabel>
                <FormControl>
                  <Input placeholder="08123456789" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="kontak"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Kontak / PIC</FormLabel>
                <FormControl>
                  <Input placeholder="Bpk. Budi" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rekening"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Informasi Rekening Bank</FormLabel>
                <FormControl>
                  <Input placeholder="BCA 123456789 a.n PT Sukses Makmur" {...field} disabled={isLoading} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="alamat"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alamat Lengkap</FormLabel>
              <FormControl>
                {/* @ts-ignore */}
                <Textarea placeholder="Jl. Raya No. 123..." {...field} disabled={isLoading} />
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
            {initialData ? 'Simpan Perubahan' : 'Simpan Supplier'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
