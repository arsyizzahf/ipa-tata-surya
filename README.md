# Jelajah Tata Surya — Game Interaktif IPA

Aplikasi web **Game Interaktif IPA** bertema **Tata Surya** untuk siswa SD/MI Kelas VI dan SMP/MTs Kelas VII (Kurikulum Merdeka). Dirancang agar siap langsung dijalankan melalui **GitHub Pages** tanpa proses build tambahan.

## Mode Permainan & Fitur Utama

1. **Susun Tata Surya (Puzzle Orbit & Klasifikasi Planet)**
   - Susun 8 planet (*Merkurius* hingga *Neptunus*) ke lintasan orbit yang tepat mengelilingi Matahari menggunakan *drag-and-drop* atau *klik-lalu-pasang* (ramah layar sentuh).
   - Dilengkapi Ronde Bonus untuk mengelompokkan **Planet Dalam (Terestrial)** dan **Planet Luar (Raksasa Gas & Es)** yang dipisahkan oleh Sabuk Asteroid.

2. **Misi Roket Penjelajah (Game Arcade Canvas 2D)**
   - Kendalikan roket luar angkasa menggunakan tombol panah / `A`–`D`, geser mouse/sentuhan, atau tombol kontrol di layar.
   - Tangkap planet yang sesuai dengan deskripsi misi ilmiah (contoh: *Planet Merah*, *Planet Terpanas*, *Planet Bercincin Mencolok*) dan hindari meteoroid serta planet pengecoh.

3. **Kuis Cepat Antariksa (15 Soal + Ilustrasi SVG)**
   - Soal acak seputar karakteristik planet, Matahari, rotasi dan revolusi Bumi, fase Bulan, gerhana Matahari dan Bulan, serta benda langit kecil (asteroid, komet, meteoroid).
   - Dilengkapi pengatur waktu per soal, pengali kombo (*streak*), bantuan **50:50** dan **Petunjuk**, serta pembahasan ilmiah instan.

4. **Lab Simulasi Orbit & Gerhana**
   - **Simulator Tata Surya**: Amati pergerakan orbit planet secara *real-time*, atur kecepatan revolusi, tampilkan Sabuk Asteroid, dan klik benda langit untuk membuka kartu fakta lengkap.
   - **Simulator Fase Bulan & Gerhana**: Geser posisi sudut Bulan (0°–360°) untuk melihat perubahan fase Bulan serta terjadinya **Gerhana Matahari** dan **Gerhana Bulan** lengkap dengan bayangan **umbra** dan **penumbra**.

5. **Sistem XP, Lencana Penjelajah & Sertifikat**
   - Progres, skor terbaik, dan 6 lencana pencapaian tersimpan otomatis di `localStorage` browser, lengkap dengan efek suara sintesis (*Web Audio API*) yang dapat dinyalakan/dimatikan dan fitur cetak rapor penjelajah.

## Cara Menjalankan di GitHub Pages

1. Pastikan repositori berisi `index.html`, `style.css`, `app.js`, dan `.nojekyll` pada branch `main`.
2. Buka **Settings → Pages** di repositori GitHub, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
3. Akses situs melalui tautan GitHub Pages yang tersedia.
