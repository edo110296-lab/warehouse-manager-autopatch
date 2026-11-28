# Warehouse Manager v1.4.9.1 — Preview Candidate

Status: PREVIEW_CANDIDATE_NOT_DEPLOYED

## Perubahan
- Menghapus tombol duplikat **Buka Pusat Kendali Admin Utama** dari halaman pemilihan gudang.
- Mempertahankan tombol **Kelola Departemen & Hak Admin** dan fungsi Admin Center yang sudah ada.
- Menambahkan satu kolom pencarian di **Laporan Stok → Rincian stok per lokasi** untuk mencari berdasarkan kode atau nama barang.
- Menambahkan tombol **View** pada setiap baris stok. Tombol menggunakan dialog detail barang yang sudah ada (`showQr(itemId)`), termasuk foto, QR Code, dan rincian stok per lokasi.

## Batas perubahan
- Tidak mengubah struktur data Firestore, Firestore Rules, autentikasi, atau alur penyimpanan stok.
- Tidak mengubah ekspor CSV; ekspor tetap mencakup seluruh data stok.
- Tidak menghapus atau mengganti implementasi dialog detail barang yang sudah digunakan modul lain.

## Validasi
- Periksa sintaks JavaScript.
- Uji pencarian kode dan nama barang.
- Uji tombol View pada beberapa baris dan pastikan dialog foto/QR/detail terbuka.
- Pastikan tombol Admin Center duplikat tidak tampil dan tombol Kelola Departemen & Hak Admin tetap berfungsi.

Preview dan Production menggunakan proyek Firebase yang sama (`warehouse-manager-d5ed7`). Pengujian tidak boleh melakukan perubahan data stok. Deploy Production memerlukan persetujuan terpisah.
