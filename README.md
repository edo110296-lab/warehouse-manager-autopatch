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

`firestore.rules` adalah sumber Firestore Rules yang dilacak untuk repo ini dan ditautkan dari `firebase.json`. Workflow Rules terpisah hanya menerbitkan Rules ke proyek `warehouse-manager-d5ed7` setelah environment `production` menyetujui deploy. Workflow preview dan Hosting tetap tidak mengubah Rules.

Rules membatasi akses dokumen dan beberapa transisi status. Data `cloudState` dan `stockView` disimpan sebagai JSON dalam satu string, sehingga Rules tidak dapat memvalidasi izin per tindakan di dalam payload; aturan tingkat fitur tersebut masih bergantung pada aplikasi. Sebelum persetujuan deploy, tinjau perubahan Rules dan pastikan akun operasional memiliki `adminGroupStatus: "ACTIVE"` dan `adminPermissions` berupa array.

## Paket historis

ZIP backup dan patch lama tetap tersedia secara lokal, tetapi diabaikan oleh Git karena tidak diperlukan untuk menjalankan aplikasi. Catatan versi sebelumnya dipertahankan sebagai dokumentasi historis.
