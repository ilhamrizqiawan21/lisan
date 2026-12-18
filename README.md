# Lisan

Web belajar nahwu dan shorof berbahasa Indonesia. Prototipe lokal untuk pemula hingga pembaca topik lanjutan. Materi ringkas ini belum ditashih pengajar dan bukan terjemahan lengkap kitab. Tidak ada akun, pelacakan, atau sinkronisasi ke server.

## Mulai

Buka index.html di browser dengan JavaScript aktif. Untuk alamat penyimpanan stabil, jalankan dari direktori ini dengan Python 3.

```sh
python3 -m http.server 4387 --bind 127.0.0.1
```

Buka http://127.0.0.1:4387/ lalu pilih Materi. Berkas lokal bekerja tanpa internet kecuali tautan ke kitab. Simpanan contoh dan progres ada pada localStorage untuk alamat browser tersebut. Sesi latihan dimulai ulang ketika halaman dimuat ulang. Kebijakan browser untuk penyimpanan file lokal bisa berbeda.

## Peta belajar

| Tingkat | Nahwu | Shorof |
|---|---|---|
| Dasar | 1–17. Jenis kata, unsur kalimat, i‘rab, idhafah, na‘at | 18–30. Akar, wazan, bentuk waktu dan pelaku |
| Menengah | 31–49. Tanda cabang, pengubah i‘rab, pengikut, hal, tamyiz | 50–62. Enam bab, verba lemah, mazid, turunan |
| Mahir | 63–82. Manshubat, bilangan, amil, isytighal, tanazu‘ | 83–100. I‘lal, ibdal, idgham, turunan mu‘tal, lafif |

Setiap bacaan memiliki contoh, arti, analisis dan satu soal. Menjawab benar pada halaman bacaan menandai materi selesai. Latihan menyediakan 8 soal pemanasan terpisah dan memilih 10 soal dari bank tiap tingkat secara acak. Memilih tingkat lain memulai sesi baru. Di Bedah kalimat, pilih tiap kata pada 12 kalimat yang telah dianalisis. Tabel tasrif mencakup 3 akar beraturan, 6 bentuk istilahi dan 14 posisi dhamir. Peta belajar di Taman Ilmu menunjukkan kemajuan per tingkat dan bidang. Tampilan mendukung tema terang dan gelap.

## Kota Ilmu

Di desktop, pilih tujuan dari menu samping. Di ponsel, gunakan bilah bawah atau ketuk jumlah poin untuk membuka Taman Ilmu. Setiap materi yang selesai memberi 10 poin. Bonus 20 poin berlaku pada hari saat tiga tantangan berbeda berhasil diselesaikan.

Materi bisa dijelajahi melalui Jalur atau Daftar. Pada materi pertama, ketuk kata Arab untuk menyorot langkah, tokoh, arah, atau masjid. Balai Latihan menyediakan Susun Kalimat, Tebak Harakat, Pasangkan Kata, Dengar dan Pilih, Bangun Kata, serta Tantangan Harian.

## Aktivitas interaktif

- Di beranda, pilih Bedah kalimat untuk menjelajah kata, menebak peran, menyusun ulang contoh, atau membandingkan tiga akhiran kata murid. Tautan dari bacaan muncul jika seluruh teks Arab cocok.
- Di Lab tasrif, pilih kata dan bentuk. Keping hijau menunjukkan akar, keping emas menunjukkan tambahan. Gunakan panah, putar ulang, atau tebak bentuk lain. Animasi CSS mengikuti preferensi pengurangan gerak.
- Setelah latihan, baca pembahasan soal yang terlewat dan ulangi subset tersebut. Hasil sesi hilang ketika halaman dimuat ulang atau saat pindah tingkat.
- Target tiga tantangan berbeda dicatat oleh explore.js dalam lisan.daily di penyimpanan browser. Tanggal mengikuti perangkat. Tidak ada akun atau layanan pihak ketiga.
- Dengar memutar MP3 lokal pada 1× atau 0,7×. Sertakan seluruh direktori audio/ saat menyalin situs. Browser memuat klip yang dipilih saat tombol ditekan. Siswa tidak perlu memasang suara Arab.
- audio-list.cjs memetakan setiap teks unik ke nama berkas berdasarkan SHA-256. Jalankan node audio-list.cjs untuk melihat daftar yang diharapkan. Saat mengubah teks, tambahkan MP3 yang sesuai dan perbarui audio/clips.js. Jalankan node check.cjs untuk memastikan semua teks memiliki klip.
- Audio sintetis untuk uji lokal menggunakan [Kareem medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ar/ar_JO/kareem/medium/MODEL_CARD) dengan fonem eSpeak NG yang disesuaikan, ONNX Runtime 1.24.4 dan MP3 mono 22.050 Hz. Model tidak disertakan. Sebelum publikasi, konfirmasi hak distribusi suara dan minta pengajar meninjau pelafalan, khususnya tasydid, panjang vokal serta harakat akhir.

## Rujukan

- [Al-Ajurumiyah](https://ar.wikisource.org/wiki/الآجرومية_في_قواعد_علم_العربية) untuk pembagian kata, i‘rab, marfu‘at, manshubat dan majrurat.
- [Alfiyah Ibnu Malik](https://ar.wikisource.org/wiki/ألفية_ابن_مالك) dan [Syarah Ibnu ‘Aqil](https://upload.wikimedia.org/wikisource/ar/6/6c/شرح_ابن_عقيل_على_الألفية.pdf) untuk pendalaman nahwu.
- [Syadza al-‘Arf](https://najafdesertlibrary.com/book/شذا-العرف-في-فن-الصرف/v/1) untuk pembagian fi‘il dan perubahan kata.

Contoh disusun untuk latihan, bukan kutipan Al-Qur’an. Rujukan menunjukkan bidang pembahasan. Verifikasi ahli per contoh masih diperlukan terutama untuk khilaf i‘rab dan pengecualian wazan.

## Teknis dan keputusan

Aplikasi HTML, CSS dan JavaScript statis tanpa paket runtime, build atau backend. Dipilih agar dapat dipakai lokal dan mudah dipindahkan. Tidak memerlukan lockfile, migrasi atau audit paket produksi. Font lokal beserta lisensi berada di fonts. Warna diatur sebagai token di awal style.css untuk tema terang dan gelap; ubah token, bukan nilai warna per komponen. Panorama beranda menggunakan siang.webp atau malam.webp sesuai tema. Lima penanda di peta menampilkan pratinjau Madrasah, Perpustakaan, Balai Latihan, Taman Ilmu, dan Koleksi. city.js mengelola tampilan kota dan soal tambahan. Ilustrasi lama kota.webp tetap tersedia. Tautan ke Materi, Tasrif, dan Latihan tersedia di navigasi utama. Aset lama city.svg tetap tersedia. Panduan SPA standar proyek diterapkan untuk navigasi hash dan pemulihan saat penyimpanan ditolak.

Data di nahwu.js dan shorof.js dikelompokkan per tingkat. Tiap baris berisi judul, aturan, contoh, arti, analisis, soal, jawaban benar dan dua pengecoh yang dipisah tanda pipa. Urutan pilihan berubah di layar. Gunakan hanya data editorial tepercaya. Progres memakai indeks sehingga perubahan urutan materi perlu migrasi kunci. study.js mengelola materi dan tabel. app.js mengatur halaman, simpanan dan kuis. data.js menyimpan contoh interaktif dan pola.

## Verifikasi lokal

```sh
node --check city.js
node --check explore.js
node --check app.js
node --check study.js
node --check data.js
node check.cjs
```

Lihat VERIFIKASI.md untuk pengujian browser dan batasnya.
