# HEMATIN v4 — UI Revisi Dosen

## Fitur utama
- Login
- Register
- Lupa password
- Dashboard
- Perangkat
- Rekomendasi
- Logout dengan modal konfirmasi
- Grafik konsumsi per perangkat
- Penyimpanan data per akun di browser

## Perubahan revisi
1. Tampilan diperjelas dan dibuat lebih rapi.
2. Bagian kartu dataset pada halaman Perangkat dihilangkan.
3. Konsumsi per perangkat di Dashboard diubah menjadi grafik batang visual.
4. Logout dibuat lebih jelas dengan tombol khusus dan pop-up konfirmasi.
5. Daftar perangkat tetap memakai dataset internal dari `data/perangkat.js`, tetapi bagian informasinya tidak ditampilkan di halaman.

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka folder `hematin-website` di VS Code.
3. Pasang ekstensi Live Server.
4. Klik kanan `index.html`.
5. Pilih **Open with Live Server**.

## Catatan
Sistem login pada versi ini masih berupa prototipe frontend:
- akun disimpan pada browser (LocalStorage),
- password di-hash SHA-256,
- lupa password adalah simulasi lokal,
- belum menggunakan backend / database server.
