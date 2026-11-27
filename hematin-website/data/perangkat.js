/* Dataset referensi HEMATIN v2.4 — dikurasi 26 November 2026. */
/* Nilai default adalah estimasi referensi, bukan spesifikasi semua model. */
window.HEMATIN_DATASET = [
  {
    "id": "ac-half-pk",
    "name": "AC 1/2 PK",
    "aliases": [
      "AC setengah PK",
      "AC 0,5 PK",
      "AC 0.5 PK",
      "Air Conditioner 1/2 PK"
    ],
    "category": "pendingin",
    "defaultWatt": 400,
    "minWatt": 350,
    "maxWatt": 450,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03",
      "SRC04"
    ],
    "source": "Tarulo (2026); 99.co Indonesia (2025)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Default 400 W adalah nilai tengah rentang 350–450 W. Nilai aktual dipengaruhi merek, inverter/non-inverter, dan kondisi operasi.",
    "secondaryNote": "99.co juga mencantumkan 400 W sebagai contoh AC 1/2 PK.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "ac-1pk",
    "name": "AC 1 PK",
    "aliases": [
      "AC 1PK",
      "Air Conditioner 1 PK",
      "Pendingin ruangan 1 PK"
    ],
    "category": "pendingin",
    "defaultWatt": 800,
    "minWatt": 700,
    "maxWatt": 900,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02",
      "SRC03",
      "SRC01"
    ],
    "source": "Sejasa (2026); Tarulo (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Default 800 W adalah nilai tengah rentang referensi 700–900 W. Periksa label daya AC yang digunakan.",
    "secondaryNote": "Modul SMKN 2 Bitung (2022) memakai 590 W sebagai contoh perhitungan AC 1 PK. Itu contoh unit dalam latihan, bukan nilai standar semua AC.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "ac-15-pk",
    "name": "AC 1,5 PK",
    "aliases": [
      "AC 1.5 PK",
      "AC satu setengah PK",
      "Air Conditioner 1.5 PK"
    ],
    "category": "pendingin",
    "defaultWatt": 1100,
    "minWatt": 1000,
    "maxWatt": 1200,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Default 1.100 W adalah nilai tengah rentang referensi 1.000–1.200 W.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "kulkas-1-pintu",
    "name": "Kulkas 1 pintu",
    "aliases": [
      "Lemari es 1 pintu",
      "Refrigerator 1 pintu"
    ],
    "category": "pendingin",
    "defaultWatt": 80,
    "minWatt": 60,
    "maxWatt": 100,
    "valueType": "rentang_referensi",
    "calculationMode": "daily_kwh",
    "defaultDailyKwh": 0.75,
    "minDailyKwh": 0.5,
    "maxDailyKwh": 1.0,
    "sourceIds": [
      "SRC03",
      "SRC01"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Daya 60–100 W merujuk pada daya saat kompresor bekerja. Konsumsi energi tipikal 0,5–1,0 kWh/hari; HEMATIN menggunakan mode energi harian agar tidak mengalikan daya kompresor dengan 24 jam.",
    "secondaryNote": "Modul SMKN 2 Bitung memberi contoh kulkas 125 W. Perbedaan dapat berasal dari model dan kondisi operasi.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "kulkas-2-pintu",
    "name": "Kulkas 2 pintu",
    "aliases": [
      "Lemari es 2 pintu",
      "Refrigerator 2 pintu"
    ],
    "category": "pendingin",
    "defaultWatt": 125,
    "minWatt": 100,
    "maxWatt": 150,
    "valueType": "rentang_referensi",
    "calculationMode": "daily_kwh",
    "defaultDailyKwh": 1.25,
    "minDailyKwh": 1.0,
    "maxDailyKwh": 1.5,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Daya 100–150 W merujuk pada daya saat kompresor bekerja. Konsumsi energi tipikal 1,0–1,5 kWh/hari; HEMATIN menggunakan mode energi harian.",
    "secondaryNote": "Angka konsumsi harian lebih sesuai untuk kulkas karena kompresor tidak menarik daya nominal secara terus-menerus selama 24 jam.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "tv-led-32-43",
    "name": "TV LED 32–43 inci",
    "aliases": [
      "Televisi LED",
      "TV LED",
      "TV 32–43 inci"
    ],
    "category": "elektronik",
    "defaultWatt": 60,
    "minWatt": 40,
    "maxWatt": 80,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03",
      "SRC01"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang referensi 40–80 W untuk TV LED 32–43 inci. Default 60 W adalah titik tengah rentang.",
    "secondaryNote": "Modul SMKN 2 Bitung memberi contoh TV LED 32 inci sebesar 55 W.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "rice-cooker-masak",
    "name": "Rice cooker (mode memasak)",
    "aliases": [
      "Magic com memasak",
      "Penanak nasi mode memasak"
    ],
    "category": "dapur",
    "defaultWatt": 350,
    "minWatt": 300,
    "maxWatt": 400,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03",
      "SRC02",
      "SRC01"
    ],
    "source": "Tarulo (2026); Sejasa (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang 300–400 W berlaku untuk mode memasak. Default 350 W adalah nilai tengah; mode dan kapasitas alat dapat mengubah daya.",
    "secondaryNote": "Modul SMKN 2 Bitung mencantumkan 550 W sebagai contoh satu unit rice cooker; angka tersebut tidak dipakai sebagai rentang umum.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "rice-cooker-hangat",
    "name": "Rice cooker (mode menghangatkan)",
    "aliases": [
      "Magic com menghangatkan",
      "Penanak nasi mode warm",
      "Rice cooker warm"
    ],
    "category": "dapur",
    "defaultWatt": 40,
    "minWatt": 30,
    "maxWatt": 50,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Mode menghangatkan memiliki daya referensi sekitar 30–50 W, berbeda dari mode memasak.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "kipas-angin",
    "name": "Kipas angin",
    "aliases": [
      "Fan",
      "Kipas meja",
      "Kipas berdiri"
    ],
    "category": "pendingin",
    "defaultWatt": 60,
    "minWatt": 40,
    "maxWatt": 75,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03",
      "SRC01"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang referensi 40–75 W. Default 60 W adalah nilai pembulatan yang juga sama dengan contoh pada modul SMKN 2 Bitung.",
    "secondaryNote": "Modul SMKN 2 Bitung mencantumkan contoh kipas angin 60 W.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "lampu-led-umum",
    "name": "Lampu LED (umum)",
    "aliases": [
      "Lampu LED",
      "Lampu hemat energi",
      "Lampu rumah"
    ],
    "category": "penerangan",
    "defaultWatt": 10,
    "minWatt": 5,
    "maxWatt": 20,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02"
    ],
    "source": "Sejasa (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Rentang umum lampu LED 5–20 W. Default 10 W adalah nilai contoh untuk memudahkan simulasi; sesuaikan dengan label lampu.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "lampu-8w",
    "name": "Lampu SL 8 W",
    "aliases": [
      "Lampu 8 W",
      "Lampu 8 watt",
      "Lampu SL 8 watt"
    ],
    "category": "penerangan",
    "defaultWatt": 8,
    "minWatt": null,
    "maxWatt": null,
    "valueType": "contoh_nominal",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC01"
    ],
    "source": "Modul SMKN 2 Bitung (2022)",
    "sourceUrl": "https://cdn.pendidikan.go.id/static/perangkat-ajar/Modul%20Ajar%20Teknik%20Instalasi%20Tenaga%20Listrik%20-%20Instalasi%20Penerangan%20Listrik%20Satu%20Fasa%20-%20Fase%20F.pdf",
    "note": "Contoh varian lampu SL 8 W pada tabel kebutuhan bahan modul. Tidak ada rentang minimum–maksimum yang dinyatakan sumber.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "lampu-12w",
    "name": "Lampu SL 12 W",
    "aliases": [
      "Lampu 12 W",
      "Lampu 12 watt",
      "Lampu SL 12 watt"
    ],
    "category": "penerangan",
    "defaultWatt": 12,
    "minWatt": null,
    "maxWatt": null,
    "valueType": "contoh_nominal",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC01"
    ],
    "source": "Modul SMKN 2 Bitung (2022)",
    "sourceUrl": "https://cdn.pendidikan.go.id/static/perangkat-ajar/Modul%20Ajar%20Teknik%20Instalasi%20Tenaga%20Listrik%20-%20Instalasi%20Penerangan%20Listrik%20Satu%20Fasa%20-%20Fase%20F.pdf",
    "note": "Contoh varian lampu SL 12 W pada tabel kebutuhan bahan modul. Tidak ada rentang minimum–maksimum yang dinyatakan sumber.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "lampu-18w",
    "name": "Lampu 18 W",
    "aliases": [
      "Lampu 18 watt"
    ],
    "category": "penerangan",
    "defaultWatt": 18,
    "minWatt": null,
    "maxWatt": null,
    "valueType": "contoh_nominal",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC01"
    ],
    "source": "Modul SMKN 2 Bitung (2022)",
    "sourceUrl": "https://cdn.pendidikan.go.id/static/perangkat-ajar/Modul%20Ajar%20Teknik%20Instalasi%20Tenaga%20Listrik%20-%20Instalasi%20Penerangan%20Listrik%20Satu%20Fasa%20-%20Fase%20F.pdf",
    "note": "Contoh daya lampu 18 W dalam latihan perhitungan instalasi modul. Bukan berarti semua lampu rumah memiliki daya 18 W.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "mesin-cuci",
    "name": "Mesin cuci",
    "aliases": [
      "Washing machine",
      "Mesin cuci 1 tabung",
      "Mesin cuci 2 tabung"
    ],
    "category": "laundry",
    "defaultWatt": 400,
    "minWatt": 300,
    "maxWatt": 500,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02",
      "SRC03"
    ],
    "source": "Sejasa (2026); Tarulo (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Rentang referensi 300–500 W. Konsumsi aktual per siklus dapat berbeda, terutama pada mesin dengan pemanas air atau fitur tambahan.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "pompa-air",
    "name": "Pompa air rumah",
    "aliases": [
      "Pompa air",
      "Water pump",
      "Pompa air sumur"
    ],
    "category": "air",
    "defaultWatt": 188,
    "minWatt": 125,
    "maxWatt": 250,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02",
      "SRC03"
    ],
    "source": "Sejasa (2026); Tarulo (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Rentang referensi 125–250 W. Default 188 W merupakan titik tengah yang dibulatkan; daya pompa harus mengikuti nameplate.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "setrika",
    "name": "Setrika listrik",
    "aliases": [
      "Setrika",
      "Iron",
      "Setrika biasa"
    ],
    "category": "laundry",
    "defaultWatt": 750,
    "minWatt": 300,
    "maxWatt": 1200,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02",
      "SRC03"
    ],
    "source": "Sejasa (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Rentang 300–1.200 W untuk setrika biasa. Model uap dapat memiliki daya lebih tinggi; jangan gunakan nilai ini untuk semua jenis setrika.",
    "secondaryNote": "Tarulo mencantumkan kisaran 300–1.000 W, sehingga rentang antar panduan memang dapat berbeda.",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "dispenser-panas",
    "name": "Dispenser air panas",
    "aliases": [
      "Dispenser",
      "Water dispenser",
      "Dispenser panas dingin"
    ],
    "category": "dapur",
    "defaultWatt": 400,
    "minWatt": 300,
    "maxWatt": 500,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang daya elemen pemanas sekitar 300–500 W. Konsumsi energi bulanan dipengaruhi lama mode pemanas aktif dan isolasi tangki.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "water-heater-instant",
    "name": "Water heater shower instan",
    "aliases": [
      "Pemanas air shower instan",
      "Instant water heater"
    ],
    "category": "air",
    "defaultWatt": 1350,
    "minWatt": 1200,
    "maxWatt": 1500,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang 1.200–1.500 W untuk tipe shower instan pada referensi Tarulo. Periksa spesifikasi produk karena tipe dan kapasitas berbeda.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "water-heater-storage",
    "name": "Water heater listrik (tipe tangki)",
    "aliases": [
      "Pemanas air listrik tangki",
      "Storage water heater"
    ],
    "category": "air",
    "defaultWatt": 3250,
    "minWatt": 2000,
    "maxWatt": 4500,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC02"
    ],
    "source": "Sejasa (2026)",
    "sourceUrl": "https://www.sejasa.com/blog/cara-menghitung-kebutuhan-daya-listrik-rumah/",
    "note": "Rentang 2.000–4.500 W dari panduan Sejasa untuk water heater secara umum. Tipe tangki dan kapasitas memengaruhi daya; cek label produk.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "microwave",
    "name": "Microwave",
    "aliases": [
      "Oven microwave",
      "Microwave oven"
    ],
    "category": "dapur",
    "defaultWatt": 800,
    "minWatt": 600,
    "maxWatt": 1000,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC05"
    ],
    "source": "EnergySage (2024)",
    "sourceUrl": "https://www.energysage.com/electricity/house-watts/how-many-watts-does-microwave-use/",
    "note": "Rentang umum 600–1.000 W; default 800 W adalah nilai tengah. Pastikan membedakan daya input listrik dan daya keluaran memasak pada spesifikasi.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "laptop",
    "name": "Laptop",
    "aliases": [
      "Notebook",
      "Komputer jinjing"
    ],
    "category": "elektronik",
    "defaultWatt": 65,
    "minWatt": null,
    "maxWatt": null,
    "valueType": "contoh_nominal",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC04"
    ],
    "source": "99.co Indonesia (2025)",
    "sourceUrl": "https://www.99.co/id/panduan/cara-menghitung-kebutuhan-listrik-rumah/",
    "note": "Contoh daya 65 W pada tabel perhitungan 99.co. Daya adaptor merupakan rating maksimum; konsumsi aktual berubah menurut beban dan pengisian baterai.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "charger-hp",
    "name": "Charger HP",
    "aliases": [
      "Charger ponsel",
      "Pengisi daya HP",
      "Adaptor HP"
    ],
    "category": "elektronik",
    "defaultWatt": 10,
    "minWatt": null,
    "maxWatt": null,
    "valueType": "contoh_nominal",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC04"
    ],
    "source": "99.co Indonesia (2025)",
    "sourceUrl": "https://www.99.co/id/panduan/cara-menghitung-kebutuhan-listrik-rumah/",
    "note": "Contoh daya 10 W pada tabel perhitungan 99.co. Adaptor fast charging dapat memiliki rating lebih tinggi; konsumsi aktual bergantung pada ponsel dan proses pengisian.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "router-wifi",
    "name": "Router Wi-Fi",
    "aliases": [
      "Router wifi",
      "Modem WiFi",
      "Router internet"
    ],
    "category": "elektronik",
    "defaultWatt": 8,
    "minWatt": 5,
    "maxWatt": 10,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC03"
    ],
    "source": "Tarulo (2026)",
    "sourceUrl": "https://tarulo.com/id/electrical/appliance-power-consumption",
    "note": "Rentang daya 5–10 W. Perangkat biasanya aktif dalam waktu lama sehingga durasi pemakaian berpengaruh besar terhadap total kWh.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  },
  {
    "id": "hair-dryer",
    "name": "Hair dryer",
    "aliases": [
      "Pengering rambut",
      "Hairdryer"
    ],
    "category": "perawatan",
    "defaultWatt": 1125,
    "minWatt": 750,
    "maxWatt": 1500,
    "valueType": "rentang_referensi",
    "calculationMode": "power_time",
    "defaultDailyKwh": null,
    "minDailyKwh": null,
    "maxDailyKwh": null,
    "sourceIds": [
      "SRC06"
    ],
    "source": "CETDEM (2005)",
    "sourceUrl": "https://cetdem.org.my/sustainable_energy/audit_0505v2_en.pdf",
    "note": "Rentang referensi 750–1.500 W dari panduan audit energi rumah tangga Malaysia. Gunakan label daya produk aktual sebagai acuan utama.",
    "secondaryNote": "",
    "reviewedAt": "2026-11-26"
  }
];
