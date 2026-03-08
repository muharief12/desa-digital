// types/index.ts

export interface Profile {
  id: string; // UUID dari Supabase Auth
  nik: string;
  nama_lengkap: string;
  email: string;
  role: "admin" | "warga" | "perangkat_desa";
  created_at: string;
}

export interface Keluarga {
  id: string;
  nomor_kk: string;
  kepala_keluarga_id: string; // Relasi ke Profile
  alamat: string;
  rt_rw: string;
}

export interface Anggota {
  id: string;
  keluarga_id: string; // Relasi ke Keluarga
  profile_id: string; // Relasi ke Profile
  hubungan_keluarga: "istri" | "anak" | "orang_tua" | "lainnya";
}

export interface Bansos {
  id: string;
  nama_program: string;
  deskripsi: string;
  tgl_penyaluran: string;
  status: "aktif" | "selesai";
}

export interface Kegiatan {
  id: string;
  judul: string;
  deskripsi: string;
  lokasi: string;
  waktu_mulai: string;
  kategori: "kerja_bakti" | "rapat" | "posyandu";
}

export interface Surat {
  id: string;
  warga_id: string;
  jenis_surat: "domisili" | "kematian" | "pindah_datang";
  status: "pending" | "diproses" | "selesai" | "ditolak";
  file_url?: string;
}

export interface Retribusi {
  id: string;
  warga_id: string;
  nominal: number;
  keterangan: string; // e.g., "Iuran Sampah Januari"
  status_bayar: "lunas" | "belum_bayar";
  midtrans_order_id?: string;
}
