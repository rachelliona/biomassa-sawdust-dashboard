# Dashboard Biomassa Sawdust PLTU Suralaya 8

Dashboard statis: target dan realisasi pasokan sawdust, harian dan bulanan, daftar pengadaan mitra, dan daftar PJ.

## Menjalankan
Buka folder ini lewat server statis, misalnya:

    python3 -m http.server 8000

lalu buka http://localhost:8000. Membuka `index.html` langsung dari file (file://) tidak memuat CSV di folder `data/`.

## Isi
- `index.html`: halaman dashboard.
- `shim.js`: pemuat data CSV dan penggambar grafik. Tidak mengirim data ke mana pun.
- `data/`: CSV hasil ekspor dari Laporan Harian Sawdust PLTU Suralaya 8 dan Daftar Pengadaan PEI 2026.

## Catatan
Repo ini berisi data operasional. Simpan sebagai private dan jangan aktifkan GitHub Pages publik tanpa persetujuan.
