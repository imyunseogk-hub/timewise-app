TIMEWISE PWA — Panduan singkat

Isi:
- index.html: struktur halaman
- styles.css: desain
- app.js: timer sesi, pengaturan batas, penyimpanan lokal, pengingat
- manifest.webmanifest: identitas PWA
- sw.js: cache dasar agar halaman bisa dibuka kembali secara offline
- icons/timewise.svg: ikon

Cara menerbitkan:
1. Buat repository publik bernama timewise-app di GitHub.
2. Unggah semua isi folder ini (bukan folder pembungkus timewise-pwa).
3. Buka Settings > Pages.
4. Pada Build and deployment pilih Deploy from a branch.
5. Pilih branch main dan folder /(root), lalu Save.
6. Tunggu GitHub Pages menerbitkan alamat HTTPS.
7. Buka alamat itu di Chrome Android. Gunakan menu Chrome > Add to Home screen / Install app.

Batasan penting:
TIMEWISE menghitung sesi ketika pemantauan dimulai di website ini. Ia tidak membaca statistik penggunaan aplikasi Android lain dan tidak memblokir aplikasi.
Notifikasi browser memerlukan izin. Pengingat batas waktu dijamin berjalan saat halaman aktif; browser/Android dapat menunda timer atau menghentikan halaman di latar belakang. Push notification saat website ditutup memerlukan backend push service yang belum disertakan.
Data sesi disimpan di browser perangkat ini melalui localStorage.
