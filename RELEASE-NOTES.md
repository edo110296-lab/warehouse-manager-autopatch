# Warehouse Manager v1.4.10.0 — Rilis lengkap untuk review

Status: paket lokal siap ditinjau; belum di-commit, di-push, atau di-deploy.

## Isi rilis

Paket mempertahankan aplikasi penuh dan asetnya. Pembaruan runtime versi 1.4.10.0 mencakup penetapan grup izin per akun, snapshot izin pada profil akun, dukungan akun EMPLOYEE dan ADMIN_GUDANG, pemeriksaan izin operasional di sisi aplikasi, pembaruan konteks akses saat profil/departemen berubah, serta validasi transaksional untuk persetujuan dan penghapusan Master Barang yang masih berstatus PENDING. Fitur aplikasi lain dan aset Firebase/PWA tetap disertakan.

## Keamanan dan batasan

Pemeriksaan izin operasional adalah pemeriksaan sisi klien, bukan otorisasi server. Firestore Rules dan migrasi Custom Claims tidak termasuk dalam rilis ini. File Rules yang disertakan merupakan fragmen lama/khusus fitur dan bukan satu konfigurasi Rules terpadu yang telah diverifikasi. Jangan deploy fragmen tersebut sebagai aturan produksi.

Preview dan Production mengarah ke proyek Firebase yang sama (`warehouse-manager-d5ed7`), sehingga perubahan data saat pengujian preview dapat terlihat di Production. Jangan memakai preview untuk uji tulis data produksi.

## Validasi yang tercatat

Catatan validasi statis dan pemeriksaan sintaks yang dilakukan saat menyiapkan patch ada di `RELEASE-NOTES-v1.4.10.0.md` dan `audit-reports/`. Browser end-to-end dan Firebase live tidak diuji dalam pekerjaan ini.

Tidak ada akses atau perubahan data Firestore, perubahan Firestore Rules, commit, push, atau deployment saat menyusun paket ini.