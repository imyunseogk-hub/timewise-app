TIMEWISE PWA — VERSI AWAL

Isi folder:
- index.html: pengantar, dashboard, pengaturan, dan halaman peringatan
- styles.css: desain responsif
- app.js: navigasi dan batas waktu custom
- manifest.webmanifest: identitas PWA
- sw.js: cache offline dasar
- icons/timewise.svg: ikon

BATASAN PENTING:
Ini prototipe antarmuka PWA. Statistik Instagram/YouTube/TikTok yang tampil adalah DATA CONTOH, bukan data asli Android. PWA tidak dapat membaca UsageStatsManager secara langsung.
Untuk pemantauan semua aplikasi, perlu aplikasi Android pendamping yang meminta izin Usage Access (PACKAGE_USAGE_STATS), membaca UsageStatsManager, dan mengirimkan data ke dashboard. Notifikasi Android memerlukan POST_NOTIFICATIONS pada Android 13+. Pemeriksaan latar belakang harus memperhitungkan optimasi baterai; WorkManager berkala memiliki interval minimum 15 menit sehingga tidak menjamin peringatan tepat detik batas.

CARA PUBLISH:
1. Ekstrak ZIP.
2. Upload semua ISI folder ini ke root repository GitHub (bukan folder pembungkus).
3. Commit ke branch main.
4. GitHub repository > Settings > Pages.
5. Pilih Deploy from a branch, branch main, folder /(root), lalu Save.
6. Tunggu URL GitHub Pages aktif.
7. Buka URL di Chrome Android > menu > Add to Home screen.
