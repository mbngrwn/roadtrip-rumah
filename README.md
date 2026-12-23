# Road Trip Jakarta – Gresik (2H1M)

Dashboard perencana perjalanan & **Mode Co-Pilot** untuk rute **Jakarta → Gresik** (24–25 Desember 2026) via Tol Trans-Jawa, dirancang ramah **ibu hamil & balita** serta siap dipakai **offline** di jalan tol (PWA).

**Live App:** [mbngrwn.github.io/roadtrip-rumah](https://mbngrwn.github.io/roadtrip-rumah/)

---

## Fitur Utama

- **Deteksi Kondisi Otomatis (Zero-Slider)** — Jam perangkat, tanggal/hari perjalanan (Hari 1 / Hari 2), dan posisi GPS sepanjang koridor Jakarta–Gresik dideteksi otomatis tanpa slider manual.
- **Setup Modal 1x (Anti-Salah Pencet)** — Status perjalanan (*Belum Jalan* / *Sudah Di Jalan*) dan preferensi keluarga (interval istirahat bumil, *nap* KM 379A Batang, opsi bungkus makan, serta pilihan kota hotel malam 1) tersimpan dalam modal ringkas 2 langkah.
- **4 Tab Terpadu:**
  - **📍 Pantau / Di Jalan** — Ringkasan kesiapan pra-jalan, radar GPS langsung, estimasi tiba real-time, alert rekomendasi rest area/hotel terdekat, tombol 1-tap **Check-out Sekarang**, dan kirim update ke WhatsApp.
  - **🗓 Jadwal** — Rencana perjalanan Hari 1 & Hari 2 yang tersinkron dengan kondisi aktual.
  - **🏨 Hotel** — Pilihan 6 kota transit (Pekalongan, Batang KM 379A, Semarang, Salatiga, Solo, Sragen) beserta detail hotel ramah keluarga.
  - **⛽ Tol/RA** — Direktori 27 rest area di sepanjang rute dan estimasi tarif e-toll & BBM.
- **Timer Pit-Stop Bumil (Hybrid GPS)** — Mendeteksi pergerakan/kecepatan GPS dan mengingatkan jadwal istirahat secara otomatis, lengkap dengan mode darurat & Co-Pilot.
- **PWA Offline & Mode Gelap** — Dapat di-install ke *Home Screen* HP (`sw.js` + `manifest.webmanifest`) dan mendukung mode gelap anti-silau untuk berkendara malam.

---

## Struktur Proyek

```text
.
├── index.html            # Aplikasi utama (UI, logika jadwal, GPS, timer, & state)
├── sw.js                 # Service worker untuk cache offline PWA
├── manifest.webmanifest  # Konfigurasi installable PWA
├── icon-192.png          # Ikon aplikasi 192x192
├── icon-512.png          # Ikon aplikasi 512x512
└── icon.svg              # Ikon vektor aplikasi
```

---

## Pengembangan Lokal

Aplikasi ini bersifat statis tanpa *build step*. Untuk mencoba secara lokal, jalankan server HTTP statis dari root folder:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

> **Catatan PWA:** Jika melakukan pembaruan pada `index.html`, perbarui `CACHE_NAME` di `sw.js` agar perangkat pengguna otomatis mengambil versi terbaru.
