// Mock data types and dummy data for SIMONTA frontend
// Used across all pages until API integration

export type Role = "mahasiswa" | "dosen" | "kaprodi" | "admin";

export type BabStatus = "completed" | "active" | "revision" | "pending" | "waiting-review";

export interface BabProgress {
  name: string;
  status: BabStatus;
  deadline?: string;
  submittedAt?: string;
  comment?: string;
}

export interface Mahasiswa {
  id: string;
  nama: string;
  nim: string;
  jurusan: string;
  angkatan: string;
  email: string;
  status: "aktif" | "belum-mengajukan" | "selesai" | "nonaktif";
  judulTA?: string;
  dosenPembimbing?: DosenPembimbing;
  tahunMulaiBimbingan?: string;
  progress: BabProgress[];
}

export interface DosenPembimbing {
  id: string;
  nama: string;
  email: string;
  bidangKeahlian: string;
  deskripsi: string;
  jamBimbingan: string;
  kuota: number;
  terisi: number;
}

export interface Pengajuan {
  id: string;
  mahasiswa: Mahasiswa;
  judulTA: string;
  deskripsiTA: string;
  fileProposal: string;
  status: "menunggu" | "diterima" | "ditolak";
  alasanPenolakan?: string;
  tanggalPengajuan: string;
}

export interface JadwalBimbingan {
  id: string;
  tanggal: string;
  waktu: string;
  topik: string;
  lokasi: string;
  catatan?: string;
}

export interface KomentarDosen {
  id: string;
  bab: string;
  isiKomentar: string;
  tanggal: string;
  dosenNama: string;
}

// ======== MOCK DATA ========

export const mockDosen: DosenPembimbing = {
  id: "d1",
  nama: "Dr. Ahmad Fauzi, M.Kom.",
  email: "ahmad.fauzi@univ.ac.id",
  bidangKeahlian: "Machine Learning & Data Science",
  deskripsi: "Peneliti aktif di bidang machine learning dengan fokus pada natural language processing dan computer vision. Membimbing 80+ mahasiswa TA dalam 10 tahun terakhir.",
  jamBimbingan: "Senin & Rabu, 10:00 - 12:00",
  kuota: 8,
  terisi: 6,
};

export const mockDosen2: DosenPembimbing = {
  id: "d2",
  nama: "Dr. Siti Nurhaliza, M.T.",
  email: "siti.nurhaliza@univ.ac.id",
  bidangKeahlian: "Software Engineering & IoT",
  deskripsi: "Spesialis pengembangan perangkat lunak dan Internet of Things dengan pengalaman industri dan akademik.",
  jamBimbingan: "Selasa & Kamis, 13:00 - 15:00",
  kuota: 8,
  terisi: 7,
};

export const mockDosen3: DosenPembimbing = {
  id: "d3",
  nama: "Prof. Budi Santoso, Ph.D.",
  email: "budi.santoso@univ.ac.id",
  bidangKeahlian: "Cybersecurity & Network",
  deskripsi: "Profesor bidang keamanan siber dengan publikasi internasional dan pengalaman konsultasi keamanan.",
  jamBimbingan: "Rabu & Jumat, 09:00 - 11:00",
  kuota: 6,
  terisi: 4,
};

export const mockProgressActive: BabProgress[] = [
  { name: "Pengajuan", status: "completed", submittedAt: "2026-02-15" },
  { name: "Bab 1", status: "completed", deadline: "2026-03-15", submittedAt: "2026-03-10", comment: "Latar belakang sudah baik, lanjutkan." },
  { name: "Bab 2", status: "completed", deadline: "2026-04-15", submittedAt: "2026-04-12", comment: "Tinjauan pustaka lengkap." },
  { name: "Bab 3", status: "active", deadline: "2026-05-15" },
  { name: "Bab 4", status: "pending", deadline: "2026-06-15" },
  { name: "Bab 5", status: "pending", deadline: "2026-07-15" },
  { name: "Sidang", status: "pending" },
];

export const mockProgressRevision: BabProgress[] = [
  { name: "Pengajuan", status: "completed", submittedAt: "2026-01-20" },
  { name: "Bab 1", status: "completed", deadline: "2026-02-20", submittedAt: "2026-02-18" },
  { name: "Bab 2", status: "revision", deadline: "2026-03-20", submittedAt: "2026-03-18", comment: "Referensi kurang, tambahkan minimal 5 jurnal internasional." },
  { name: "Bab 3", status: "pending", deadline: "2026-04-20" },
  { name: "Bab 4", status: "pending", deadline: "2026-05-20" },
  { name: "Bab 5", status: "pending", deadline: "2026-06-20" },
  { name: "Sidang", status: "pending" },
];

export const mockProgressAlmostDone: BabProgress[] = [
  { name: "Pengajuan", status: "completed", submittedAt: "2025-09-10" },
  { name: "Bab 1", status: "completed", deadline: "2025-10-10", submittedAt: "2025-10-08" },
  { name: "Bab 2", status: "completed", deadline: "2025-11-10", submittedAt: "2025-11-05" },
  { name: "Bab 3", status: "completed", deadline: "2025-12-10", submittedAt: "2025-12-09" },
  { name: "Bab 4", status: "completed", deadline: "2026-01-10", submittedAt: "2026-01-08" },
  { name: "Bab 5", status: "waiting-review", deadline: "2026-02-10", submittedAt: "2026-02-07" },
  { name: "Sidang", status: "pending" },
];

export const mockCurrentMahasiswa: Mahasiswa = {
  id: "m1",
  nama: "Syifa Aulia Rahma",
  nim: "2110010001",
  jurusan: "Teknik Informatika",
  angkatan: "2021",
  email: "syifa.aulia@student.univ.ac.id",
  status: "aktif",
  judulTA: "Implementasi Machine Learning untuk Prediksi Kelulusan Mahasiswa Berbasis Data Akademik",
  dosenPembimbing: mockDosen,
  tahunMulaiBimbingan: "2026",
  progress: mockProgressActive,
};

export const mockMahasiswaList: Mahasiswa[] = [
  mockCurrentMahasiswa,
  {
    id: "m2",
    nama: "Rizky Pratama",
    nim: "2110010002",
    jurusan: "Teknik Informatika",
    angkatan: "2021",
    email: "rizky.pratama@student.univ.ac.id",
    status: "aktif",
    judulTA: "Pengembangan Sistem Rekomendasi Berbasis Collaborative Filtering",
    dosenPembimbing: mockDosen,
    tahunMulaiBimbingan: "2026",
    progress: mockProgressRevision,
  },
  {
    id: "m3",
    nama: "Anisa Fitri",
    nim: "2110010003",
    jurusan: "Sistem Informasi",
    angkatan: "2021",
    email: "anisa.fitri@student.univ.ac.id",
    status: "aktif",
    judulTA: "Analisis Sentimen Media Sosial Menggunakan Deep Learning",
    dosenPembimbing: mockDosen,
    tahunMulaiBimbingan: "2025",
    progress: mockProgressAlmostDone,
  },
  {
    id: "m4",
    nama: "Dimas Ardiansyah",
    nim: "2110010004",
    jurusan: "Teknik Informatika",
    angkatan: "2021",
    email: "dimas.ardiansyah@student.univ.ac.id",
    status: "aktif",
    judulTA: "Rancang Bangun Aplikasi E-Voting Berbasis Blockchain",
    dosenPembimbing: mockDosen,
    tahunMulaiBimbingan: "2026",
    progress: [
      { name: "Pengajuan", status: "completed", submittedAt: "2026-03-01" },
      { name: "Bab 1", status: "active", deadline: "2026-04-15" },
      { name: "Bab 2", status: "pending", deadline: "2026-05-15" },
      { name: "Bab 3", status: "pending", deadline: "2026-06-15" },
      { name: "Bab 4", status: "pending", deadline: "2026-07-15" },
      { name: "Bab 5", status: "pending", deadline: "2026-08-15" },
      { name: "Sidang", status: "pending" },
    ],
  },
  {
    id: "m5",
    nama: "Putri Wulandari",
    nim: "2010010012",
    jurusan: "Sistem Informasi",
    angkatan: "2020",
    email: "putri.wulandari@student.univ.ac.id",
    status: "aktif",
    judulTA: "Perancangan Dashboard Business Intelligence untuk UMKM",
    dosenPembimbing: mockDosen2,
    tahunMulaiBimbingan: "2025",
    progress: mockProgressAlmostDone,
  },
  {
    id: "m6",
    nama: "Farhan Maulana",
    nim: "2110010006",
    jurusan: "Teknik Informatika",
    angkatan: "2021",
    email: "farhan.maulana@student.univ.ac.id",
    status: "aktif",
    judulTA: "Implementasi Algoritma YOLOv8 untuk Deteksi Objek Real-time",
    dosenPembimbing: mockDosen2,
    tahunMulaiBimbingan: "2026",
    progress: mockProgressRevision,
  },
];

export const mockPengajuanList: Pengajuan[] = [
  {
    id: "p1",
    mahasiswa: {
      id: "m7",
      nama: "Andi Saputra",
      nim: "2210010001",
      jurusan: "Teknik Informatika",
      angkatan: "2022",
      email: "andi.saputra@student.univ.ac.id",
      status: "belum-mengajukan",
      progress: [],
    },
    judulTA: "Penerapan Natural Language Processing untuk Chatbot Layanan Akademik",
    deskripsiTA: "Penelitian ini bertujuan untuk mengembangkan chatbot berbasis NLP yang dapat membantu mahasiswa dalam mengakses informasi layanan akademik secara otomatis dan efisien.",
    fileProposal: "proposal_andi_saputra.pdf",
    status: "menunggu",
    tanggalPengajuan: "2026-07-28",
  },
  {
    id: "p2",
    mahasiswa: {
      id: "m8",
      nama: "Dewi Lestari",
      nim: "2210010002",
      jurusan: "Sistem Informasi",
      angkatan: "2022",
      email: "dewi.lestari@student.univ.ac.id",
      status: "belum-mengajukan",
      progress: [],
    },
    judulTA: "Pengembangan Sistem Informasi Manajemen Inventaris Berbasis Web",
    deskripsiTA: "Membangun sistem informasi manajemen inventaris yang terintegrasi untuk mengelola aset kampus secara efisien dengan fitur tracking real-time.",
    fileProposal: "proposal_dewi_lestari.pdf",
    status: "menunggu",
    tanggalPengajuan: "2026-07-30",
  },
];

export const mockJadwalBimbingan: JadwalBimbingan[] = [
  {
    id: "j1",
    tanggal: "2026-08-04",
    waktu: "10:00 - 11:00",
    topik: "Review Bab 3 — Metodologi Penelitian",
    lokasi: "Ruang Dosen Lt. 3, R.302",
  },
  {
    id: "j2",
    tanggal: "2026-08-11",
    waktu: "10:00 - 11:00",
    topik: "Konsultasi Implementasi Sistem",
    lokasi: "Online (Google Meet)",
    catatan: "Siapkan prototype yang sudah berjalan",
  },
  {
    id: "j3",
    tanggal: "2026-08-18",
    waktu: "10:00 - 11:00",
    topik: "Review Progress Bab 3",
    lokasi: "Ruang Dosen Lt. 3, R.302",
  },
];

export const mockKomentar: KomentarDosen[] = [
  {
    id: "k1",
    bab: "Bab 1",
    isiKomentar: "Latar belakang sudah cukup baik. Perkuat bagian rumusan masalah dan pastikan tujuan penelitian lebih spesifik.",
    tanggal: "2026-03-12",
    dosenNama: "Dr. Ahmad Fauzi, M.Kom.",
  },
  {
    id: "k2",
    bab: "Bab 2",
    isiKomentar: "Tinjauan pustaka sudah lengkap. Tambahkan perbandingan dengan penelitian terkait dalam bentuk tabel agar lebih jelas.",
    tanggal: "2026-04-14",
    dosenNama: "Dr. Ahmad Fauzi, M.Kom.",
  },
];

// Stats for Kaprodi analytics
export const mockAnalyticsStats = {
  totalMahasiswaAktif: 156,
  totalSelesai: 42,
  rataRataPenyelesaian: "8.5 bulan",
  terlambat: 23,
};

export const mockKeterlambatan = [
  { nama: "Budi Hartono", nim: "2010010005", jurusan: "Teknik Informatika", angkatan: "2020", selisihHari: 45, tahap: "Bab 4", dosen: "Dr. Ahmad Fauzi, M.Kom." },
  { nama: "Sari Indah", nim: "2010010008", jurusan: "Sistem Informasi", angkatan: "2020", selisihHari: 38, tahap: "Bab 3", dosen: "Dr. Siti Nurhaliza, M.T." },
  { nama: "Rendi Kurniawan", nim: "2010010011", jurusan: "Teknik Informatika", angkatan: "2020", selisihHari: 30, tahap: "Bab 5", dosen: "Prof. Budi Santoso, Ph.D." },
  { nama: "Mega Puspita", nim: "2110010015", jurusan: "Sistem Informasi", angkatan: "2021", selisihHari: 21, tahap: "Bab 2", dosen: "Dr. Ahmad Fauzi, M.Kom." },
  { nama: "Agus Setiawan", nim: "2110010018", jurusan: "Teknik Informatika", angkatan: "2021", selisihHari: 14, tahap: "Bab 3", dosen: "Dr. Siti Nurhaliza, M.T." },
  { nama: "Lia Rahma", nim: "2110010022", jurusan: "Sistem Informasi", angkatan: "2021", selisihHari: 7, tahap: "Bab 1", dosen: "Prof. Budi Santoso, Ph.D." },
];

export const mockBebanDosen = [
  { nama: "Dr. Ahmad Fauzi, M.Kom.", bidang: "Machine Learning", kuota: 8, terisi: 6, kapasitasIdeal: 8 },
  { nama: "Dr. Siti Nurhaliza, M.T.", bidang: "Software Engineering", kuota: 8, terisi: 7, kapasitasIdeal: 8 },
  { nama: "Prof. Budi Santoso, Ph.D.", bidang: "Cybersecurity", kuota: 6, terisi: 4, kapasitasIdeal: 6 },
  { nama: "Dr. Rina Wati, M.Sc.", bidang: "Data Science", kuota: 8, terisi: 8, kapasitasIdeal: 8 },
  { nama: "Dr. Hendra Gunawan, M.T.", bidang: "Cloud Computing", kuota: 6, terisi: 5, kapasitasIdeal: 6 },
];

export const mockAdminUsers = [
  { id: "a1", nama: "Admin Utama", email: "admin@univ.ac.id", role: "admin" as const, status: "aktif" as const },
  { id: "a2", nama: "Admin Backup", email: "admin2@univ.ac.id", role: "admin" as const, status: "aktif" as const },
];

export const mockKaprodiUsers = [
  { id: "kp1", nama: "Dr. Ir. Susanto, M.T.", email: "susanto@univ.ac.id", role: "kaprodi" as const, jurusan: "Teknik Informatika", status: "aktif" as const },
  { id: "kp2", nama: "Dr. Maya Sari, M.Kom.", email: "maya.sari@univ.ac.id", role: "kaprodi" as const, jurusan: "Sistem Informasi", status: "aktif" as const },
];

export const mockArsipMahasiswa = [
  { id: "ar1", nama: "Ahmad Yusuf", nim: "1910010001", jurusan: "Teknik Informatika", angkatan: "2019", status: "selesai" as const, judulTA: "Pengembangan Aplikasi Mobile E-Learning", tanggalSelesai: "2025-06-15", dosenPembimbing: "Dr. Ahmad Fauzi, M.Kom." },
  { id: "ar2", nama: "Sinta Dewi", nim: "1910010002", jurusan: "Sistem Informasi", angkatan: "2019", status: "selesai" as const, judulTA: "Sistem Informasi Kepegawaian Berbasis Web", tanggalSelesai: "2025-07-20", dosenPembimbing: "Dr. Siti Nurhaliza, M.T." },
  { id: "ar3", nama: "Roni Setiawan", nim: "1810010005", jurusan: "Teknik Informatika", angkatan: "2018", status: "nonaktif" as const, judulTA: "-", tanggalSelesai: "-", dosenPembimbing: "-" },
];
