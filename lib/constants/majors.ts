// Common majors in Indonesian context
export const MAJORS = [
  // Engineering & Technology
  "Teknik Informatika",
  "Teknik Komputer",
  "Sistem Informasi",
  "Ilmu Komputer",
  "Teknik Elektro",
  "Teknik Mesin",
  "Teknik Sipil",
  "Teknik Industri",
  "Teknik Kimia",
  "Teknik Lingkungan",
  "Teknik Perkapalan",
  "Teknik Penerbangan",
  "Teknik Geofisika",
  "Teknik Geologi",
  "Teknik Material",
  "Teknik Biomedik",
  "Data Science",
  "Artificial Intelligence",

  // Business & Economics
  "Manajemen",
  "Akuntansi",
  "Ekonomi",
  "Bisnis",
  "Marketing",
  "Keuangan",
  "Kewirausahaan",
  "Bisnis Digital",
  "Ekonomi Syariah",
  "Perbankan Syariah",
  "Manajemen Bisnis",
  "Manajemen Pemasaran",
  "Akuntansi Keuangan",

  // Social Sciences & Humanities
  "Psikologi",
  "Ilmu Komunikasi",
  "Hubungan Masyarakat",
  "Ilmu Politik",
  "Hubungan Internasional",
  "Sosiologi",
  "Antropologi",
  "Ilmu Hukum",
  "Ilmu Administrasi",
  "Administrasi Publik",
  "Administrasi Bisnis",

  // Natural Sciences
  "Matematika",
  "Fisika",
  "Kimia",
  "Biologi",
  "Statistika",
  "Geofisika",
  "Ilmu Lingkungan",

  // Medical & Health
  "Kedokteran",
  "Kedokteran Gigi",
  "Keperawatan",
  "Kebidanan",
  "Farmasi",
  "Kesehatan Masyarakat",
  "Gizi",
  "Psikologi Klinis",

  // Arts & Design
  "Desain Komunikasi Visual",
  "Desain Produk",
  "Desain Interior",
  "Arsitektur",
  "Seni Rupa",
  "Musik",
  "Film & Televisi",
  "Fotografi",

  // Education
  "Pendidikan Bahasa Inggris",
  "Pendidikan Matematika",
  "Pendidikan Guru Sekolah Dasar",
  "Pendidikan Anak Usia Dini",

  // Agriculture & Marine
  "Agroteknologi",
  "Agribisnis",
  "Kehutanan",
  "Perikanan",
  "Kelautan",
  "Teknologi Pangan",

  // Others
  "Sastra Inggris",
  "Sastra Indonesia",
  "Sejarah",
  "Geografi",
  "Ilmu Perpustakaan",
  "Jurnalistik",
] as const;

export type Major = (typeof MAJORS)[number];
