# Lisan — Kota Ilmu

Usulan desain ulang, 18 Desember 2026. Implementasi dimulai pada sesi berikutnya.

## Arah desain

Pertahankan kehangatan ilustrasi kota di beranda hingga ke halaman belajar. Pengguna bisa menjelajah kota atau langsung melanjutkan pelajaran. Gunakan pendekatan perjalanan belajar seperti Duolingo, eksplorasi konsep seperti Brilliant, serta ilustrasi orisinal bergaya buku cerita dengan arsitektur Islam klasik. Jaga kesan dewasa untuk santri, mahasiswa, dan pembelajar umum.

Pemeriksaan lokal beranda pada 1180 × 780 dan 375 × 812 menunjukkan identitas visual yang kuat. Di ponsel, Materi dan Latihan lebih banyak memakai teks dan panel putih. Lab Tasrif sudah memiliki animasi keping huruf. Kembangkan interaksi yang sudah ada agar gerak membantu pengguna memahami materi.

## Bahasa visual dan maskot

Gunakan gouache dan cat air digital, tekstur kertas lembut, ornamen geometris, cahaya hangat, dan kedalaman perspektif.

| Warna | Kode | Fungsi |
|---|---|---|
| Zamrud | #096B5B | Aksi utama |
| Hijau gelap | #123E38 | Judul dan navigasi |
| Emas antik | #C58B38 | Pencapaian |
| Krem perkamen | #FBF7ED | Latar |
| Biru langit | #83C9D5 | Ilustrasi dan informasi |
| Terakota | #C76B49 | Aksen hangat |
| Biru malam | #102A38 | Tema gelap |

Maskot burung hudhud kecil menyambut, membuka buku, berpikir, memberi petunjuk, merayakan keberhasilan, atau tertidur saat diam. Jauhkan gerakan dari teks Arab selama pengguna membaca.

## Beranda

Buat kota berlapis dengan awan, burung, riak dan pantulan sungai, perahu, dedaunan, serta kedalaman mengikuti kursor. Pada malam hari hadirkan bintang, jendela bercahaya, dan lentera. Saat lokasi dipilih, sorot bangunan, tampilkan pratinjau, lalu dekatkan kamera secara halus. Sediakan akses sentuh dan papan ketik serta tombol Mulai atau Lanjut belajar.

| Lokasi | Tujuan |
|---|---|
| Madrasah Nahwu | Struktur kalimat |
| Perpustakaan Shorof | Perubahan bentuk kata |
| Balai Latihan | Tantangan |
| Taman Ilmu | Pencapaian |
| Ruang Koleksi | Contoh tersimpan |

## Materi dan buku interaktif

Petakan 100 materi dalam jalur yang menyala mengikuti progres. Tingkat Dasar melewati perkampungan, taman, dan madrasah. Menengah menuju perpustakaan, jembatan, dan pusat kota. Mahir mencapai akademi dan istana ilmu. Pertahankan tampilan daftar, filter, dan kebebasan membuka materi.

Gunakan pelajaran pertama sebagai contoh ilustrasi kontekstual untuk ذَهَبَ زَيْدٌ إِلَى الْمَسْجِدِ (Zaid pergi ke masjid). Saat pengguna memilih ذَهَبَ, animasikan langkah. Sorot tokoh untuk زَيْدٌ, tampilkan arah untuk إِلَى, dan sorot bangunan untuk الْمَسْجِدِ.

## Bedah kalimat dan Lab Tasrif

- Pada كَتَبَ الطَّالِبُ الدَّرْسَ, gambar garis dari tiap kata menuju fungsi fi‘il, fa‘il, dan maf‘ul bih. Pertahankan urutan kanan ke kiri. Tambahkan keping yang bisa disusun, perubahan harakat bertahap, sorotan mengikuti audio, dan petunjuk saat keliru.
- Di Lab Tasrif, pertahankan huruf akar ك ت ب saat memperlihatkan كَتَبَ, يَكْتُبُ, كَاتِبٌ, dan مَكْتُوبٌ. Animasikan huruf tambahan dan harakat, sesuaikan ilustrasi dengan arti, dan sediakan penggeser untuk mengamati perubahan perlahan.

## Latihan dan pencapaian

Kembangkan Susun Kalimat, Tebak Harakat, Pasangkan Kata, Dengar dan Pilih, Bangun Kata, dan Tantangan Harian. Rayakan jawaban benar dengan bintang dan progres. Jika keliru, berikan petunjuk visual dan kesempatan mencoba lagi. Pertahankan pembahasan serta pengulangan soal yang salah.

## Urutan pengerjaan

1. Tetapkan sistem visual, ilustrasi berlapis, dan maskot. Gunakan beranda sebagai acuan.
2. Bangun kota interaktif siang dan malam. Pastikan contoh Bedah kalimat tetap mudah dijangkau pada ponsel.
3. Terapkan peta perjalanan dan buku interaktif.
4. Kembangkan Bedah kalimat dan Lab Tasrif.
5. Tambahkan permainan, pencapaian, dan respons maskot.
6. Uji performa, ponsel, desktop, kedua tema, papan ketik, pengurangan gerak, audio, progres, dan penggunaan offline.

Pertahankan HTML, CSS, JavaScript, penyimpanan lokal, dan 148 klip audio. Gunakan SVG, CSS dan WebP. Pertimbangkan GSAP lokal untuk rangkaian gerak kompleks, Canvas untuk efek lingkungan, dan Web Audio bila diperlukan. Hormati prefers-reduced-motion. Materi dan pelafalan sintetis masih perlu tinjauan pengajar sebelum publikasi.
