# Dataset Perangkat Listrik HEMATIN — Versi 2.4

**Tanggal kurasi:** 26 November 2026  
**Jumlah entri:** 24 profil perangkat  
**Jenis dataset:** dataset sekunder hasil kurasi referensi (bukan hasil survei rumah tangga dan bukan data pengukuran langsung).

## 1. Tujuan dataset

Dataset ini menjadi katalog pengetahuan awal bagi HEMATIN. Pengguna dapat mencari perangkat, melihat daya referensi, lalu menggunakan nilai tersebut sebagai titik awal untuk menghitung estimasi konsumsi listrik dan biaya.

Dataset ini bukan data historis konsumsi listrik dari rumah tangga tertentu. Dataset juga bukan dataset pelatihan Machine Learning. HEMATIN menggunakan **Rule-Based System**, sehingga data perangkat dipakai sebagai basis pengetahuan, sedangkan rekomendasi dibuat oleh aturan yang ditulis di `script.js`.

## 2. Isi dataset

Katalog memuat 24 profil perangkat dalam kategori:
- Pendingin: AC, kulkas, kipas angin.
- Penerangan: lampu LED.
- Elektronik: TV, laptop, charger HP, router Wi-Fi.
- Dapur: rice cooker, dispenser, microwave.
- Laundry: mesin cuci dan setrika.
- Peralatan air: pompa air dan water heater.
- Perawatan: hair dryer.

File yang tersedia:
- `perangkat.csv`: tabel katalog yang mudah dibuka di Excel.
- `perangkat.json`: data terstruktur untuk aplikasi atau analisis.
- `perangkat.js`: dataset yang dimuat langsung oleh website.
- `sumber.csv`: daftar referensi dan kegunaan masing-masing sumber.
- `kamus_data.csv`: penjelasan setiap kolom dataset.

## 3. Cara nilai default ditentukan

1. Jika sumber memberikan rentang, `defaultWatt` ditetapkan pada nilai tengah rentang atau nilai representatif yang dibulatkan. Contoh: rentang AC 1 PK 700–900 W menghasilkan nilai awal 800 W.
2. Jika sumber hanya memberikan satu contoh angka, nilai dimasukkan sebagai `contoh_nominal`; kolom `minWatt` dan `maxWatt` dibiarkan kosong. Artinya angka tersebut bukan rentang minimum dan maksimum.
3. Varian lampu 8 W, 12 W, dan 18 W disimpan sebagai contoh varian nominal yang tercantum di modul pembelajaran.
4. Bila dua sumber memberikan angka berbeda, perbedaan tersebut dijelaskan dalam `secondaryNote`. Angka tidak dipaksakan menjadi satu standar universal.
5. Pengguna tetap harus mengutamakan label/nameplate atau buku manual perangkat yang benar-benar digunakan.

## 4. Dua metode perhitungan

### A. Perangkat yang dihitung dari daya dan waktu (`power_time`)

Untuk sebagian besar perangkat:

`kWh/bulan = daya (W) × jumlah unit × jam pemakaian per hari × 30 ÷ 1.000`

Contoh: TV 60 W, satu unit, dipakai 5 jam/hari:

`60 × 1 × 5 × 30 ÷ 1.000 = 9 kWh/bulan`

### B. Kulkas yang dihitung dari energi harian (`daily_kwh`)

Kulkas menggunakan kompresor yang hidup dan mati secara otomatis. Karena itu, mengalikan daya kompresor dengan 24 jam dapat melebihkan hasil. Untuk dua profil kulkas, dataset menyediakan `defaultDailyKwh` dan rentang kWh/hari dari referensi.

`kWh/bulan = konsumsi harian (kWh) × jumlah unit × 30`

Contoh kulkas 1 pintu dengan default 0,75 kWh/hari:

`0,75 × 1 × 30 = 22,5 kWh/bulan`

Di website, saat pengguna memilih kulkas dari katalog, form menampilkan input energi rata-rata kWh/hari dan tidak menggunakan input jam/hari. Daya nominal tetap ditampilkan sebagai informasi referensi.

## 5. Arti kolom penting

- `defaultWatt`: daya awal untuk pengisian otomatis.
- `minWatt` dan `maxWatt`: hanya diisi jika sumber menyebut rentang. Kosong bukan berarti nol.
- `valueType`: membedakan rentang referensi dan contoh angka tunggal.
- `calculationMode`: memilih rumus perhitungan.
- `defaultDailyKwh`: konsumsi harian awal untuk perangkat yang memakai metode energi harian.
- `sourceIds`: ID sumber yang dijelaskan di `sumber.csv`.
- `note` dan `secondaryNote`: konteks dan batasan data.

## 6. Sumber referensi

1. Selviwidakti. (2022). *Modul Ajar Teknik Instalasi Tenaga Listrik: Instalasi Penerangan Listrik Satu Fasa*. SMKN 2 Bitung.  
   https://cdn.pendidikan.go.id/static/perangkat-ajar/Modul%20Ajar%20Teknik%20Instalasi%20Tenaga%20Listrik%20-%20Instalasi%20Penerangan%20Listrik%20Satu%20Fasa%20-%20Fase%20F.pdf
2. Zufdy, G. U. (2026, 21 Juli). *Ini Cara Menghitung Kebutuhan Daya Listrik Rumah!*. Sejasa.  
   https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/
3. Tarulo. (2026, 20 September). *Berapa watt peralatan rumah, dan berapa lama token bertahan*.  
   https://tarulo.com/id/electrical/appliance-power-consumption
4. Yulius, Y. (2025, 27 Mei). *Mudah! Begini Cara Menghitung Kebutuhan Listrik Rumah, Harian & Bulanan*. 99.co Indonesia.  
   https://www.99.co/id/panduan/cara-menghitung-kebutuhan-listrik-rumah/
5. Marsh, J. (2024, 2 Desember). *How many watts does a microwave use?*. EnergySage.  
   https://www.energysage.com/electricity/house-watts/how-many-watts-does-microwave-use/
6. CETDEM. (2005). *Auditing Energy Usage for Households*.  
   https://cetdem.org.my/sustainable_energy/audit_0505v2_en.pdf
7. Kementerian Energi dan Sumber Daya Mineral Republik Indonesia. (2005). *Peraturan Menteri ESDM Nomor 0031 Tahun 2005 tentang Tata Cara Pelaksanaan Penghematan Energi*.  
   https://jdih.esdm.go.id/common/dokumen-external/permen-esdm-31-2005.pdf

## 7. Batasan dan saran validasi

- Rentang daya merupakan estimasi dari sumber sekunder dan dapat berbeda menurut merek, kapasitas, teknologi, tegangan, serta mode operasi.
- Angka default bukan hasil pengukuran alat tertentu.
- Untuk hasil yang lebih akurat, baca label daya dan label energi pada perangkat, atau ukur konsumsi dengan watt meter/kWh meter.
- Pada kulkas, gunakan konsumsi kWh/hari atau kWh/tahun pada label energi jika tersedia.
- Tarif listrik pada aplikasi adalah input pengguna; tarif contoh tidak boleh dianggap selalu berlaku untuk semua golongan pelanggan.
- Estimasi HEMATIN bukan pengganti pengukuran meter PLN.

## 8. Keterangan akademik yang disarankan

Gunakan istilah: **“dataset sekunder hasil kurasi referensi daya dan konsumsi energi perangkat listrik rumah tangga.”**

Hindari menyebutnya sebagai dataset primer hasil survei, data pengukuran aktual, dataset resmi nasional, atau dataset pelatihan Machine Learning.

Penjelasan metode yang tepat: dataset menjadi basis pengetahuan perangkat, sedangkan proses rekomendasi dilakukan dengan aturan IF–THEN dalam Rule-Based System.
