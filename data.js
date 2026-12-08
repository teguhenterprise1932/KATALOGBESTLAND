// ============================================================
// DATA NGALIYAN WA COMMUNITY — edit file ini untuk update isi website
// ============================================================

const SITE = {
  nama: "Ngaliyan WA Community",
  waAdmin: "6281234567890", // nomor admin (format 62, tanpa + atau 0 di depan)
};

// Kategori otomatis dibaca dari produk. Urutan tampil di filter:
const KATEGORI = ["Kuliner", "Fashion", "Jasa", "Lainnya"];

// ---------- BERITA & PENGUMUMAN ----------
// Berita terbaru taruh paling atas.
const BERITA = [
  {
    judul: "Kerja Bakti Bersama Minggu Pagi",
    tanggal: "2026-12-13",
    label: "Pengumuman",
    isi: "Warga RW 05 diajak kerja bakti membersihkan saluran air mulai pukul 06.30. Bawa alat kebersihan masing-masing.",
  },
  {
    judul: "Bazar UMKM Warga Akhir Bulan",
    tanggal: "2026-12-05",
    label: "Kegiatan",
    isi: "UMKM anggota komunitas bisa membuka lapak gratis. Daftar lewat admin sebelum tanggal 20.",
  },
  {
    judul: "Jadwal Posyandu Desember",
    tanggal: "2026-12-02",
    label: "Info Wilayah",
    isi: "Posyandu balita dan lansia dilaksanakan setiap Kamis pertama dan ketiga di balai warga.",
  },
];

// ---------- PRODUK / JASA UMKM ----------
// Salin satu blok { ... }, tempel di bawahnya, lalu ubah isinya.
// - wa      : nomor WA penjual (format 62...)
// - varian  : isi [] jika tidak ada pilihan varian
// - gambar  : isi link foto (misal "img/nasi-ayam.jpg"), kosongkan "" untuk memakai emoji
const PRODUK = [
  {
    id: 1,
    nama: "Nasi Ayam Geprek",
    umkm: "Dapur Bu Sari",
    kategori: "Kuliner",
    harga: 18000,
    deskripsi: "Ayam krispi dengan sambal bawang, nasi hangat, dan lalapan segar.",
    emoji: "🍗",
    gambar: "",
    wa: "6281111111111",
    varian: ["Level 1", "Level 3", "Level 5"],
  },
  {
    id: 2,
    nama: "Bandeng Presto Duri Lunak",
    umkm: "Bandeng Mbak Ratih",
    kategori: "Kuliner",
    harga: 45000,
    deskripsi: "Bandeng presto khas Semarang, durinya empuk. Isi 1 ekor besar.",
    emoji: "🐟",
    gambar: "",
    wa: "6282222222222",
    varian: ["Original", "Pedas"],
  },
  {
    id: 3,
    nama: "Kaos Batik Semarang",
    umkm: "Batik Ngaliyan Putra",
    kategori: "Fashion",
    harga: 85000,
    deskripsi: "Kaos katun combed 30s dengan motif batik khas Semarang.",
    emoji: "👕",
    gambar: "",
    wa: "6283333333333",
    varian: ["S", "M", "L", "XL"],
  },
  {
    id: 4,
    nama: "Jasa Cuci Motor Panggilan",
    umkm: "Bersih Kilat",
    kategori: "Jasa",
    harga: 25000,
    deskripsi: "Cuci motor langsung ke rumah di area Ngaliyan, tanpa antre.",
    emoji: "🛵",
    gambar: "",
    wa: "6284444444444",
    varian: [],
  },
  {
    id: 5,
    nama: "Es Teh Jumbo",
    umkm: "Dapur Bu Sari",
    kategori: "Kuliner",
    harga: 6000,
    deskripsi: "Teh melati dingin ukuran 500 ml, bisa kurang manis.",
    emoji: "🧋",
    gambar: "",
    wa: "6281111111111",
    varian: ["Manis", "Kurang Manis"],
  },
  {
    id: 6,
    nama: "Servis AC & Kulkas",
    umkm: "Dingin Jaya Teknik",
    kategori: "Jasa",
    harga: 75000,
    deskripsi: "Cuci dan cek AC atau kulkas di rumah. Garansi servis 7 hari.",
    emoji: "🔧",
    gambar: "",
    wa: "6285555555555",
    varian: ["AC 0,5–1 PK", "AC 1,5–2 PK", "Kulkas"],
  },
];
