# Sistem Desain: Gotik Modern

## 1. Definisi Gaya

- **Nama:** Gotik Modern
- **Tipe:** Gelap, Elegan, Berani
- **Kata Kunci:** gotik modern, gelap, elegan, berani, romantis, rumit, kontras tinggi, melankolis, canggih, arsitektural
- **Era:** Kebangkitan Gotik Kontemporer
- **Terang/Gelap:**  ✓ Penuh

## 2. Palet Warna

- **Warna Utama:** Hitam Onyx #1A1A1A, Merah Maroon #8B0000, Perak #C0C0C0, Putih Gading #F5F5F5
- **Warna Sekunder:** Ungu #8c178cff, Hijau Hutan #73d773ff, Putih #FFFFFF

## 3. Efek Visual

Tipografi kontras tinggi, ilustrasi, seni garis yang rumit, font blackletter modern, fotografi dramatis, efek asap halus, garis arsitektural yang terdefinisi, elemen bunga romantis, elegan Animasi

## 4. Kata Kunci untuk Perintah AI

Rancang halaman arahan bergaya gotik modern. Gunakan: hitam onyx dan merah darah, tipografi kontras tinggi, seni garis yang rumit, font blackletter modern, fotografi dramatis, efek asap halus, garis arsitektur yang tegas, elemen bunga romantis.

## 4. Kata Kunci untuk Perintah AI

Rancang halaman arahan bergaya gotik modern. Gunakan: hitam onyx dan merah darah, tipografi kontras tinggi, seni garis yang rumit, font blackletter modern, fotografi dramatis, efek asap halus, garis arsitektur yang tegas, elemen bunga romantis.

## 5. CSS Teknis

```css
background: #1A1A1A, color: #F5F5F5, font-family: 'UnifrakturMaguntia', cursive, border: 1px solid #C0C0C0, box-shadow: 0 0 15px rgba(192,192,192,0.3), text-shadow: 0 0 5px #8B0000, animation: fade-in-out 4s infinite alternate, filter: contrast(1.2), background-image: url('gothic-pattern.svg'), background-blend-mode: overlay
```

## 6. Variabel Sistem Desain

```css
--onyx-black-gothic: #1A1A1A, --blood-red-gothic: #8B0000, --silver-gothic: #C0C0C0, --off-white-gothic: #F5F5F5, --line-art-thickness: 1px, --font-gothic: 'UnifrakturMaguntia', cursive
```

## 7. Daftar Periksa Implementasi

- ☐ Tipografi kontras tinggi
- ☐ Ilustrasi garis yang rumit
- ☐ Font blackletter modern
- ☐ Fotografi dramatis
- ☐ Efek asap yang halus
- ☐ Garis arsitektur yang terdefinisi

## 8. Tema dan Suasana Visual

Modern Gothic — Desain keseluruhan dengan estetika gothic modern, gelap, dan elegan. Templat dan prompt siap AI. Gaya Modern Gothic mewakili tren modern dalam desain UI/UX web dengan fokus keseluruhan.

- Kepadatan: 5/10 — Seimbang
- Variasi: 4/10 — Sedang
- Pergerakan: 6/10 — Ekspresif

## 9. Palet Warna dan Fungsinya

- **Hitam Onyx** (#1A1A1A) — Permukaan gelap, latar belakang utama
- **Merah Darah** (#8B0000) — Status kesalahan, tindakan destruktif
- **Perak** (#C0C0C0) — Warna pendukung untuk palet
- **Putih Pudar** (#F5F5F5) — Permukaan terang, latar belakang kartu
- **Ungu Tua** (#480048) — Warna aksen, elemen penekanan
- **Hijau Hutan** (#228B22) — Status sukses, indikator positif
- **Putih** (#FFFFFF) — Permukaan sekunder

## 10. Aturan Tipografi

- **Tampilan / Hero:** UnifrakturMaguntia — Bobot 700, spasi rapat, digunakan untuk Judul yang berdampak
- **Isi:** UnifrakturMaguntia — Bobot 400, tinggi baris 16px/1.6, maksimum 72 karakter per baris
- **Label UI / Subjudul:** UnifrakturMaguntia — 0.875rem, bobot 500, spasi huruf tipis
- **Monospace:** JetBrains Mono — Digunakan untuk kode, metadata, dan nilai teknis

Skala:
- Hero: clamp(2.5rem, 5vw, 4rem)
- H1: 2.25rem
- H2: 1.5rem
- Isi: 1rem / 1.6
- Kecil: 0.875rem

## 11. Gaya Komponen

- **Tombol Utama:** Bentuk dengan sudut membulat lembut (0.5rem). Isi dengan warna aksen. Saat diarahkan kursor: Gelapkan 8% + bayangan timbul halus. Aktif: Offset sentuh -1px. Bobot font 600. Tanpa cahaya eksternal.

- **Tombol Sekunder / Bayangan:** Varian dengan garis luar. Batas 1,5px dengan warna pudar. Teks dengan warna utama. Saat diarahkan kursor: Isian latar belakang yang halus.

- **Kartu:** Sudut membulat lembut (0,5rem). Latar belakang permukaan. Bayangan halus (0 2px 12px rgba(0,0,0,0.06)). Batas 1px.

- **Kolom Input:** Label di atas kolom. Batas 1px. Lingkaran fokus: Warna aksen 2px dengan offset 2px. Teks kesalahan di bawahnya berwarna merah semantik. Tidak ada label mengambang.

- **Navigasi:** Latar belakang permukaan utama. Elemen aktif: Indikator warna aksen. Bobot font 500 saat aktif.

- **Kerangka:** Animasi berkilau yang sesuai dengan dimensi komponen. Tidak ada indikator pemuatan melingkar.

- **Status Kosong:** Komposisi berbasis ikon dengan teks deskriptif dan tombol aksi.

## 12. Prinsip Desain

- **Grid:** CSS Grid sebagai sistem utama. Lebar maksimum: 1280px, dipusatkan dengan padding samping 1,5rem.

- **Ritme Spasi:** Seimbang. Unit dasar: 0,5rem (8px).

- **Spasi Vertikal Antar Bagian:** clamp(4rem, 8vw, 8rem).

- **Tata Letak Utama:** Layar terpisah (teks di sebelah kiri, visual di sebelah kanan).

- **Bagian Fitur:** Baris teks + gambar berselang-seling dengan pola zigzag. Tidak ada tiga kolom yang sama.

- **Responsif Seluler:** Semua tata letak multi-kolom akan menyusut di bawah 768px. Tanpa meluap

**kontrak indeks-z:** dasar (0) / navigasi lengket (100) / overlay (200) / modal (300) / roti panggang (500).

## 13. Gerak & Interaksi

- **Fisika:** Pegas — kekakuan 120, redaman 20. Transisi yang percaya diri dan berbobot.
- **Animasi entri:** Pudar + terjemahan-Y (16 piksel → 0) dengan kemudahan lebih dari 480 mdtk. Kaskade terhuyung-huyung untuk daftar: 100 md antar item.
- **Status arahkan kursor:** Skala(1,03) + peningkatan bayangan lebih dari 200 md.
- **Transisi halaman:** Pudar + geser (300 md).
- **Performa:** Hanya animasi transformasi dan opacity. Tidak ada properti yang memicu tata letak.

## 14. Anti-Pola (Dilarang)

- Tidak ada emoji di UI — gunakan sistem ikon saja (Lucide, Heroicons)
- Tidak boleh menggunakan latar belakang putih bersih (#FFFFFF) — gunakan permukaan berwarna putih pucat atau gelap
- Tidak ada warna aksen yang terlalu jenuh (batas saturasi: 80%)
- Tidak ada tata letak fitur 3 kolom dengan lebar yang sama — gunakan kisi zig-zag atau asimetris
- Tidak ada `h-screen` — gunakan `min-h-[100dvh]`
- Tidak ada klise copywriting AI: "Elevate", "Seamless", "Unleash", "Next-Gen"
- Tidak ada tautan gambar eksternal yang rusak — gunakan picsum.photos atau SVG sebaris
- Tidak ada lorem ipsum umum di demo

## Konteks Sejarah

Estilo Gótico Moderno mewakili kecenderungan modern dalam desain UI/UX web dengan fokus umum.

## Caso de Uso

Landing Page, Tailwind CSS 