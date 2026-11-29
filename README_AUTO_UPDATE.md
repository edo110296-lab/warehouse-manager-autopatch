# Warehouse Manager v1.4.10.0

Paket rilis aplikasi lengkap untuk versi 1.4.10.0. Ekstrak ZIP, lalu jalankan Firebase CLI dari folder hasil ekstrak.

## Isi dan kemampuan aplikasi

Paket ini mempertahankan aplikasi Warehouse Manager beserta fitur inventaris, lokasi, transaksi stok, pengiriman/penerimaan, laporan dan ekspor, dukungan offline PWA, sinkronisasi Firebase, Admin Center, penetapan grup izin per akun, serta pemeriksaan izin operasional versi 1.4.10.0. Ikon, konfigurasi Hosting, backup, dan skrip rollback tetap disertakan.

## Pemeriksaan versi

- Label versi aplikasi: `public/index.html` (`1.4.10.0`)
- Cache PWA: `public/sw.js` (`warehouse-manager-shell-v1.4.10.0`)
- Proyek Firebase: `warehouse-manager-d5ed7`

## Deploy preview

Pastikan kredensial Firebase dan akses repositori telah disiapkan. Push ke branch `release/v1.4.10.0` untuk menjalankan workflow preview. Workflow akan mempublikasikan channel `wm14100-preview` selama 7 hari.

## Deploy production

Workflow production membutuhkan pemilihan versi `v1.4.10.0` secara manual dan persetujuan environment `production`. Untuk deployment lokal, jalankan `bash tools/deploy_production.sh`; skrip meminta konfirmasi `DEPLOY-LIVE-v1.4.10.0` sebelum memulai deploy.

## Batas keamanan dan status

Pemeriksaan izin operasional 1.4.10.0 berjalan di sisi aplikasi. Firestore Rules dan Custom Claims belum dimigrasikan untuk otorisasi backend. Audit izin dan catatan rilis menjelaskan cakupan serta batas tersebut. Jangan menggabungkan fragmen Firestore Rules yang disertakan menjadi aturan produksi tanpa review dan pengujian tersendiri.

Paket ini disiapkan untuk review lokal; membuat ZIP tidak melakukan commit, push, atau deployment.

Catatan 1.4.7.x–1.4.9.x di paket adalah dokumentasi historis.