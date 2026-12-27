# Debugging Detective

Game edukasi debugging Java pemula berbasis React + Vite.

## Menjalankan
1. Install Node.js LTS.
2. Extract ZIP dan buka folder proyek di VS Code.
3. Jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka URL lokal Vite (biasanya http://localhost:5173).

## Konten permainan
- 10 level dan 50 soal pilihan ganda (5 soal per level).
- Materi dan kunci jawaban diadaptasi dari `Bank Soal Game Java Pemula 10 Level.docx`.
- Bahasa contoh kode adalah Java.
- Satu jawaban benar menghasilkan satu bintang.
- Pemain harus menjawab benar untuk lanjut; level berikutnya terbuka setelah 5 soal selesai.
- Petunjuk tersedia 3 kali per level.
- Progres level dan bintang tersimpan di localStorage browser.
- Ringkasan materi debugging tersedia dari halaman beranda.
- Reset progres tersedia di halaman daftar kasus.

## Aset
Aset PNG dari `asset_tekmul.zip` disimpan di `public/assets/` dan digunakan langsung oleh tampilan.
