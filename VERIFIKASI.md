# Verifikasi Lisan

## Audio lokal, 15 Desember 2026

Sebelum perbaikan, tombol Dengar pada #materi/3 memunculkan pesan suara Arab tidak tersedia. Setelah perbaikan, Chrome dengan speechSynthesis dinonaktifkan memutar MP3 yang sesuai pada 360 × 800. Waktu putar bertambah, laju berubah dari 1 ke 0,7, tombol kembali setelah selesai dan setelah dihentikan. Pada 1280 × 850 diuji kegagalan permintaan MP3, coba lagi, navigasi, audio kata dan lab tasrif. Screenshot sementara di /tmp/lsvoice.png dan /tmp/lsvoicewide.png.

Seluruh 148 MP3 berhasil didekode. Durasi 0,69–5,49 detik, puncak absolut maksimum 0,804 pada skala 1, tanpa clipping sampel. Hanya sampel materi ketiga didengarkan. Tashih dan kepastian izin distribusi masih diperlukan sebelum publikasi.

## Pembaruan aktivitas interaktif (sebelum audio lokal)

Chrome lokal melalui playwright-cli, 15 Desember 2026. Pada lebar 360 dan 1280 piksel dilakukan simulasi jawaban salah dan benar di 100 materi, tebak peran dan susun kata di 12 contoh, 18 kombinasi tasrif, serta latihan salah lalu ulang benar di tiga tingkat. Tidak ditemukan luapan horizontal pada pemeriksaan tersebut. Lima tampilan utama diperiksa pada dua lebar dan dua tema. Sampel kontras teks terhadap warna latar solid memenuhi 4,5 banding 1.

Uji 360 × 800 mencakup tombol angka pada pemanasan, hasil 1 dari 8 dengan 7 soal ulang, arah panah pada kata, pencarian kosong, penyimpanan ditolak, dan target 3 dari 3 setelah muat ulang. Browser tanpa suara Arab lokal menampilkan petunjuk pemulihan. Audio aktual, tashih materi, uji dengan siswa, dan hosting produksi belum diverifikasi.

## Catatan versi awal

Prototipe lokal, 15 Desember 2026. Chromium melalui playwright-cli pada lebar 360 dan 1280 piksel, tema terang. Berkas bukti sementara di work/ terpisah dari aplikasi. Screenshot home360.png, home1280.png, materi360.png, materi1280.png, tasrif360.png, tasrif1280.png, latihan360.png, latihan1280.png, read1-360.png dan read75-1280.png. Pratinjau akhir tersedia di samping ZIP.

## Hasil

- PASS. Pemeriksaan sintaks app.js, data.js dan study.js. node check.cjs memeriksa 100 judul unik, tiga pilihan berbeda, adanya harakat, aset dan indeks soal pemanasan.
- PASS. Pada kedua lebar, semua 100 materi dibuka, jawaban salah kemudian benar disimulasikan dan progres 100/100 diperiksa setelah muat ulang. Tidak terdeteksi luapan horizontal dokumen. Uji awal materi 10 keliru memilih tombol contoh dengan nomor sama, lalu diulang dengan pemilih khusus soal.
- PASS. Klik tiap kata dalam 8 contoh, kedua panah, tambah dan hapus simpanan, buka ulang setelah reload, kondisi kosong, pilihan semua akar dan enam bentuk. Tabel memiliki 14 baris per akar. Penolakan penyimpanan disimulasikan pada beranda.
- PASS. Filter, pencarian tanpa hasil, pembaca, navigasi antarbacaan, dialog kitab, kuis dengan 7/8 benar, pengulangan dan sepuluh soal per tingkat. Tidak ada galat konsol pada rangkaian klik akhir.
- PASS. Berkas index.html lokal menampilkan 100 tautan materi dan kuis mahir dapat dijawab. Server HTTP juga diuji.
- Belum diverifikasi oleh ahli bahasa Arab, pembaca layar, perangkat fisik, Safari, Firefox maupun CI jarak jauh. Pengecekan data tidak membuktikan kebenaran ilmiah tiap kunci. Tautan kitab memerlukan internet.

## Delivery Gate

Arah visual buku belajar dengan lanskap kota, huruf Arab sebagai fokus dan ruang terpisah untuk analisis. ENERGY 2, RHYTHM 2, MOTION 1.

- R-02 PASS. Teks pembelajaran tanpa tanda pisah panjang.
- R-03 PASS. Uji lebar halaman 360 dan 1280 piksel.
- R-17 PASS. Hitungan materi berasal dari data.
- R-18 PASS. Tidak ada testimoni.
- R-23 PASS. Ilustrasi dan tanda buku orisinal untuk konsep proyek, tanpa klaim identitas resmi.
- R-24 PASS. Navigasi utama diuji dengan klik.
- R-25 PASS. Sampel warna teks pada latar pasangan utama termasuk ampersand 4,89:1, label warna 5,79:1 atau lebih, tombol hijau 6,95:1.
- R-26 PASS. Tombol terhubung ke tindakan aplikasi atau dialog.
- R-27 PASS. Simpanan dan pencarian kosong serta galat penyimpanan punya pesan. Data lokal tanpa pemuatan asinkron.
- R-28 PASS. Tidak ada FAQ.
- R-32 PASS. Fokus Tab terlihat, Enter membuka tautan, Escape menutup dialog.
- R-33 PASS. Perilaku ditulis dalam sumber lokal.
- R-34 PASS. Tema terang dan gelap. Awalnya mengikuti sistem, pengalih di header menyimpan pilihan di localStorage.
- R-35 PASS. Rangkaian browser dan pemeriksaan sintaks di atas, tanpa tahap build.
- R-36 PASS. Tidak ada klaim kinerja atau sertifikasi.
- R-37 PASS. Arah visual dan intensitas dicatat.
- R-38 PASS. Isi latihan ditandai sebagai contoh buatan.
- R-39 PASS. Kontrol HTML asli, nama tombol ikon, status pilihan, bahasa serta landmark, tanpa gerak otomatis.
- R-40 PASS. SVG latar dipramuat dan tidak menentukan tinggi isi. Font lokal.
- R-01 PASS. Peralihan warna langit menyatukan teks kiri dan matahari kanan.
- R-04 PASS. Buku untuk belajar, penanda untuk simpanan dan kaca pembesar untuk analisis.
- R-06 PASS. Fraunces mengingatkan pada buku cetak, Noto Naskh Arabic untuk harakat, label kapital pendek membedakan kategori.
- R-07 PASS. Latar bersih tanpa kisi dekoratif.
- R-08 PASS. Panah untuk perpindahan dan rujukan eksternal.
- R-09 PASS. Indikator pilihan menunjukkan status aktual.
- R-10 PASS. Tanpa efek kaca.
- R-12 PASS. Bayangan ringan membedakan bidang latihan dari halaman.
- R-13 PASS. Tanpa efek pijar.
- R-14 PASS. Daftar seragam membantu pemindaian judul, pembaca memakai urutan berbeda.
- R-19 PASS. Status langsung berubah mengikuti masukan.
- R-22 PASS. Ilustrasi kota dan masjid dibuat khusus untuk konteks belajar ini.
- Fokus PASS. Kalimat Arab, contoh bab atau soal menjadi pusat setiap layar.
- Ritme PASS. Ruang memisahkan contoh, penjelasan dan respons.
- Aksen PASS. Emas untuk judul, warna lain untuk peran gramatikal.
- Motif PASS. Buku dan judul serif menghubungkan layar.
- C-1 PASS. Hierarki mengikuti langkah membaca.
- C-2 PASS. Kontrol dapat digunakan pada alur yang diuji.
- C-3 PASS. Setiap bagian mendukung pembacaan, pencarian atau latihan.
- C-4 PASS. Dua lebar dan keadaan penyimpanan ditinjau.
- C-5 PASS. Nilai dihasilkan dari jawaban pengguna.
- R-05 PASS. Beranda langsung memuat latihan bedah.
- R-11 PASS. Bentuk kontrol berbeda menurut fungsi.
- R-15 PASS. Tindakan menyebut aktivitas seperti bedah per kata.
- R-16 PASS. Teks berpusat pada kaidah dan contoh.
- R-20 PASS. Tampilan kanan ke kiri dan harakat menandai tujuan aplikasi.
- R-21 PASS. Tema terang menyerupai kertas.
- R-29 PASS. Hijau dan krem dengan emas. Biru dan jingga membedakan label analisis.
- R-30 PASS. Ilustrasi dan susunan dibuat untuk proyek.
- R-31 PASS. Lebar pembaca dibatasi agar uraian mudah diikuti.

## Penyempurnaan tampilan, 15 Desember 2026

Chromium melalui playwright-cli pada 360 dan 1280 piksel, tema terang dan gelap. Bukti sementara di luar repo.

- PASS. node --check app.js, study.js, data.js dan node check.cjs.
- PASS. Kontras 30 pasangan token teks dan latar: terendah 4,72:1 (terang) dan 5,22:1 (gelap).
- PASS. Skip-link memindahkan fokus ke konten. Panah kiri dan kanan berpindah kata di Bedah kalimat, termasuk berputar di ujung. Titik contoh, simpan dengan toast dan jumlah di header, hapus dari Tersimpan hingga keadaan kosong.
- PASS. Pengalih tema bertahan setelah muat ulang. Peta belajar membuka Materi dengan filter bidang dan tingkat. Chip filter, pencarian langsung, hitungan hasil, keadaan tanpa hasil dengan tombol Hapus filter.
- PASS. Jawaban benar menandai materi selesai dan tampil sebagai centang di katalog. Latihan dijawab dengan tombol angka dan Enter sampai layar hasil. Dialog rujukan dari footer tertutup dengan Escape.
- PASS. Tidak ada luapan horizontal pada enam halaman di 360 piksel. Penolakan localStorage menampilkan pemberitahuan dan toast simpanan sementara. Konsol tanpa galat.
- Belum diverifikasi: pembaca layar, Safari, Firefox, perangkat fisik.
