# Warehouse Manager v1.4.8.0 — Preview Candidate

Status: PREVIEW_CANDIDATE_NOT_DEPLOYED

## Perubahan yang terlihat
- Menambahkan pintu masuk **Pusat Kendali Admin Utama** pada gate Admin dan navigasi sidebar.
- Menambahkan halaman Pusat Kendali dengan katalog izin modul.
- Menambahkan pengelolaan definisi grup: buat, edit, aktifkan, dan nonaktifkan.
- Definisi grup disimpan pada koleksi Firestore `adminGroups`.
- Label versi aplikasi dan cache PWA dinaikkan ke 1.4.8.0.

## Batas fungsi tahap ini
- Izin modul yang dipilih saat ini disimpan sebagai definisi grup; belum diterapkan untuk membatasi menu atau operasi karyawan.
- Belum ada penetapan grup utama ke akun dan belum ada override izin per akun.
- Belum ada Audit Log append-only.
- Firestore Rules aktif tidak diubah. Akses `adminGroups` mengikuti aturan catch-all yang saat ini hanya mengizinkan UID Admin Utama awal.
- Akun lain dengan Custom Claim `wmAdmin=true` belum tentu memiliki akses Firestore sampai Rules dimigrasikan secara terkoordinasi.

## Pengujian dan risiko
- Kandidat ini belum dideploy.
- Operasi CRUD grup menulis ke Firestore project `warehouse-manager-d5ed7`. Preview dan Production berbagi project/data yang sama. Jangan uji CRUD grup pada Preview tanpa menyadari bahwa data tersebut berada di project yang sama dengan aplikasi utama.
- Tidak ada perubahan Firestore Rules, Auth claims, atau data existing yang dilakukan saat pembuatan paket.
- Production tetap memerlukan persetujuan deploy terpisah.
