# Warehouse Manager v1.4.10.0

Aplikasi PWA untuk pengelolaan stok gudang dengan Firebase Hosting dan Firestore.

## Fitur

- Inventaris, lokasi, transaksi stok, pengiriman dan penerimaan.
- Laporan stok, ekspor CSV, dan dukungan offline PWA.
- Sinkronisasi cloud Firebase.
- Admin Center dengan penetapan grup izin per akun dan pemeriksaan izin operasional v1.4.10.0.

## Menjalankan lokal

Buka `public/index.html` melalui Firebase Hosting atau server lokal. Untuk memublikasikan preview, gunakan GitHub Actions branch `release/v1.4.10.0` setelah secret deploy diatur.

## GitHub Actions

Workflow otomatis menjalankan validasi pada setiap push ke branch rilis. Deploy preview berjalan bila secret repository `FIREBASE_SERVICE_ACCOUNT_WAREHOUSE_MANAGER_D5ED7` tersedia; tanpa secret, validasi tetap selesai dan deploy dilewati dengan peringatan. Workflow Production memerlukan secret tersebut serta environment `production` dengan approval reviewer. Jangan menyimpan file service account atau kredensial Firebase di repository.

Preview dan Production menunjuk proyek Firebase yang sama (`warehouse-manager-d5ed7`). Preview tetap terhubung ke data Firestore yang sama; gunakan hanya untuk pemeriksaan baca sampai pengujian tulis diisolasi.

## Batas keamanan

Pemeriksaan izin v1.4.10.0 berjalan di sisi aplikasi. Firestore Rules dan Custom Claims belum dimigrasikan untuk otorisasi backend. File Rules di root adalah fragmen historis dan tidak digunakan oleh Firebase Hosting workflow. Jangan deploy fragmen itu sebagai konfigurasi produksi.

## Paket historis

ZIP backup dan patch lama tetap tersedia secara lokal, tetapi diabaikan oleh Git karena tidak diperlukan untuk menjalankan aplikasi. Catatan versi sebelumnya dipertahankan sebagai dokumentasi historis.