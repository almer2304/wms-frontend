export interface PaginationMeta {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data: T;
}

export interface PaginatedResponse<T> {
  status: 'success' | 'error';
  message: string;
  data: {
    data: T[];
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
  };
}

// User & Auth
export interface User {
  id: number;
  nama: string;
  email: string;
  peran: 'admin' | 'staff';
  status_aktif: boolean | number;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Master Data
export interface Supplier {
  id: number;
  kode: string;
  nama: string;
  alamat: string | null;
  telepon: string | null;
  email: string | null;
  kontak?: string | null;
  npwp?: string | null;
  rekening?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Barang {
  id: number;
  kode: string;
  nama: string;
  kategori: string;
  satuan: string;
  stok_minimum: number;
  stok_saat_ini: number;
  stok_maksimum: number;
  harga_beli: number;
  harga_jual: number;
  lokasi_rak: string | null;
  created_at: string;
  updated_at: string;
}

// Transactions
export interface BarangMasukItem {
  id: number;
  barang_masuk_id: number;
  barang_id: number;
  jumlah: number;
  harga_satuan: number;
  subtotal: number;
  barang?: Barang;
}

export interface BarangMasuk {
  id: number;
  nomor_referensi: string;
  supplier_id: number;
  tanggal_masuk: string;
  keterangan: string | null;
  total_nilai: number;
  status: 'draft' | 'proses' | 'selesai' | 'batal';
  user_id: number;
  created_at: string;
  updated_at: string;
  supplier?: Supplier;
  detail?: BarangMasukItem[];
  user?: User;
}

export interface BarangKeluarItem {
  id: number;
  barang_keluar_id: number;
  barang_id: number;
  jumlah: number;
  harga_satuan: number;
  subtotal: number;
  barang?: Barang;
}

export interface BarangKeluar {
  id: number;
  nomor_referensi: string;
  jenis: 'penjualan' | 'pemakaian' | 'transfer' | 'retur';
  tanggal_keluar: string;
  keterangan: string | null;
  total_nilai: number;
  status: 'draft' | 'proses' | 'selesai' | 'batal';
  user_id: number;
  created_at: string;
  updated_at: string;
  detail?: BarangKeluarItem[];
  user?: User;
}

export interface PenyesuaianStok {
  id: number;
  nomor_referensi: string;
  tanggal_penyesuaian: string;
  keterangan: string | null;
  status: 'draft' | 'proses' | 'selesai' | 'batal';
  user_id: number;
  created_at: string;
  updated_at: string;
  detail?: PenyesuaianStokItem[];
  user?: User;
}

export interface PenyesuaianStokItem {
  id: number;
  penyesuaian_stok_id: number;
  barang_id: number;
  stok_sistem: number;
  stok_fisik: number;
  selisih: number;
  keterangan: string | null;
  barang?: Barang;
}

// Notifications
export interface Notifikasi {
  id: number;
  user_id: number;
  judul: string;
  pesan: string;
  tipe: 'stok_minimum' | 'stok_habis' | 'sistem';
  dibaca: boolean;
  created_at: string;
}

// Dashboard Summary
export interface DashboardSummary {
  total_barang: number;
  stok_kritis: number;
  nilai_stok: number;
  transaksi_hari_ini: {
    masuk: number;
    keluar: number;
  };
}

export interface StokMovementChart {
  bulan: string;
  masuk: number;
  keluar: number;
}
