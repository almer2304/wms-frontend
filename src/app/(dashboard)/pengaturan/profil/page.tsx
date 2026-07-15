'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/useAuthStore';
import { User, Lock, Mail, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilPage() {
  const { user } = useAuthStore();

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // CALL API
    toast.success('Profil berhasil diperbarui');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    // CALL API
    toast.success('Password berhasil diperbarui');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader 
        title="Pengaturan Profil" 
        description="Kelola informasi akun dan keamanan Anda." 
      />

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Informasi Umum
            </CardTitle>
            <CardDescription>
              Ubah data diri Anda yang ditampilkan di sistem.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input id="name" defaultValue={user?.nama || ''} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={user?.email || ''} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Role Akses</Label>
                <div className="flex items-center gap-2 px-3 py-2 border rounded-md bg-muted/50 w-fit">
                  <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium capitalize">{user?.peran}</span>
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit">Simpan Profil</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Lock className="h-5 w-5 text-primary" />
              Ubah Password
            </CardTitle>
            <CardDescription>
              Tingkatkan keamanan akun Anda dengan mengganti password secara berkala.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current_password">Password Saat Ini</Label>
                <Input id="current_password" type="password" required />
              </div>
              <div className="grid gap-4 md:grid-cols-2 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="new_password">Password Baru</Label>
                  <Input id="new_password" type="password" required minLength={6} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm_password">Konfirmasi Password Baru</Label>
                  <Input id="confirm_password" type="password" required minLength={6} />
                </div>
              </div>
              <div className="pt-4 flex justify-end">
                <Button type="submit" variant="default">Perbarui Password</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
