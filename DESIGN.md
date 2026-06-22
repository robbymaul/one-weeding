# 💍 Sistem Desain: Romantic Wedding Bliss

## 1. Definisi Gaya

- **Nama:** Romantic Wedding Bliss
- **Tipe:** Hangat, Romantis, Menyenangkan, Elegan
- **Kata Kunci:** romantis, hangat, lembut, pastel, bunga, cinta, manis, ceria, elegan, mewah, undangan pernikahan, perayaan
- **Era:** Modern Romance — Pernikahan Kontemporer
- **Mode:** ☀️ Terang (utama) · 🌙 Gelap (opsional untuk section tertentu)

## 2. Palet Warna

### 🌸 Warna Utama
| Nama              | Hex       | Fungsi                                      |
|--------------------|-----------|----------------------------------------------|
| Rose Blush         | `#F9E4E4` | Latar belakang utama, suasana hangat          |
| Dusty Rose         | `#D4A5A5` | Aksen tombol, highlight, link hover           |
| Deep Rose          | `#C97B84` | CTA utama, heading aksen, elemen penting      |
| Champagne Gold     | `#D4AF37` | Aksen mewah, border dekoratif, ikon premium   |

### 🌿 Warna Pendukung
| Nama              | Hex       | Fungsi                                      |
|--------------------|-----------|----------------------------------------------|
| Sage Green         | `#B7C9A8` | Elemen dekoratif daun, badge sukses           |
| Soft Lavender      | `#E6D7F1` | Background section alternatif, kartu highlight |
| Warm Ivory         | `#FFF8F0` | Permukaan kartu, latar konten utama           |
| Pure White         | `#FFFFFF` | Teks di atas warna gelap, permukaan bersih    |
| Charcoal Soft      | `#3D3D3D` | Teks body utama, paragraf                    |
| Muted Brown        | `#6B5B4E` | Teks sekunder, caption, timestamp             |

### 🎨 Gradien Romantis
```css
/* Gradient utama — Hero & Section Highlight */
background: linear-gradient(135deg, #FFF8F0 0%, #F9E4E4 50%, #E6D7F1 100%);

/* Gradient tombol CTA */
background: linear-gradient(135deg, #C97B84 0%, #D4A5A5 100%);

/* Gradient emas dekoratif */
background: linear-gradient(90deg, transparent, #D4AF37, transparent);
```

## 3. Efek Visual & Suasana

Desain keseluruhan harus membangkitkan perasaan **jatuh cinta, bahagia, dan perayaan**. Setiap elemen visual harus terasa seperti undangan pernikahan mewah yang dicetak di kertas berkualitas tinggi.

- ✨ Aksen emas halus pada border dan garis dekoratif
- 🌸 Ilustrasi bunga lembut (peony, mawar, eucalyptus) sebagai ornamen
- 💫 Animasi partikel cahaya/sparkle yang sangat halus
- 🕊️ Elemen romantis: hati, cincin, merpati sebagai ikon tematik
- 📜 Tekstur kertas linen halus di background section tertentu
- 🎀 Garis dekoratif ornamental sebagai pembatas section
- 💧 Glassmorphism lembut untuk kartu overlay

## 4. Prompt AI untuk Generasi Aset

> Rancang halaman undangan pernikahan digital yang hangat dan romantis.
> Gunakan: palet warna pastel (rose blush, dusty rose, sage green, lavender),
> tipografi elegan serif (Playfair Display), ornamen bunga peony dan eucalyptus,
> aksen emas champagne, animasi kelopak bunga jatuh yang halus,
> glassmorphism lembut, dan suasana bahagia penuh cinta.

## 5. CSS Teknis — Token Desain

```css
:root {
  /* === Warna Utama === */
  --color-rose-blush: #F9E4E4;
  --color-dusty-rose: #D4A5A5;
  --color-deep-rose: #C97B84;
  --color-champagne-gold: #D4AF37;

  /* === Warna Pendukung === */
  --color-sage-green: #B7C9A8;
  --color-soft-lavender: #E6D7F1;
  --color-warm-ivory: #FFF8F0;
  --color-pure-white: #FFFFFF;
  --color-charcoal: #3D3D3D;
  --color-muted-brown: #6B5B4E;

  /* === Permukaan === */
  --surface-primary: var(--color-warm-ivory);
  --surface-card: var(--color-pure-white);
  --surface-section-alt: var(--color-soft-lavender);
  --surface-hero: var(--color-rose-blush);

  /* === Teks === */
  --text-primary: var(--color-charcoal);
  --text-secondary: var(--color-muted-brown);
  --text-accent: var(--color-deep-rose);
  --text-on-dark: var(--color-pure-white);

  /* === Tipografi === */
  --font-display: 'Playfair Display', serif;
  --font-body: 'Cormorant Garamond', serif;
  --font-accent: 'Great Vibes', cursive;
  --font-ui: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* === Bayangan === */
  --shadow-soft: 0 4px 20px rgba(201, 123, 132, 0.12);
  --shadow-card: 0 2px 16px rgba(0, 0, 0, 0.06);
  --shadow-elevated: 0 8px 32px rgba(201, 123, 132, 0.18);
  --shadow-gold-glow: 0 0 20px rgba(212, 175, 55, 0.25);

  /* === Border === */
  --border-light: 1px solid rgba(212, 165, 165, 0.3);
  --border-gold: 1px solid rgba(212, 175, 55, 0.4);
  --border-radius-soft: 0.75rem;
  --border-radius-card: 1rem;
  --border-radius-pill: 999px;

  /* === Spasi === */
  --space-unit: 0.5rem;
  --section-gap: clamp(4rem, 8vw, 8rem);

  /* === Transisi === */
  --transition-gentle: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

## 6. Aturan Tipografi

### 🖋️ Font Keluarga

| Peran           | Font                    | Kegunaan                                          |
|-----------------|-------------------------|---------------------------------------------------|
| **Display**     | Playfair Display        | Judul hero, nama pasangan, heading utama           |
| **Body**        | Cormorant Garamond      | Paragraf, deskripsi, konten utama                  |
| **Script**      | Great Vibes             | Elemen dekoratif, kutipan cinta, "Save the Date"   |
| **UI**          | Inter                   | Label tombol, navigasi, elemen interaktif          |
| **Monospace**   | JetBrains Mono          | Kode, metadata teknis                              |

### 📐 Skala Tipografi

| Level       | Ukuran                          | Font              | Bobot | Spasi Huruf |
|-------------|----------------------------------|--------------------|-------|-------------|
| **Hero**    | `clamp(2.5rem, 6vw, 4.5rem)`   | Playfair Display   | 700   | -0.02em     |
| **H1**      | `2.25rem`                       | Playfair Display   | 700   | -0.01em     |
| **H2**      | `1.75rem`                       | Playfair Display   | 600   | normal      |
| **H3**      | `1.25rem`                       | Cormorant Garamond | 600   | normal      |
| **Body**    | `1.125rem / 1.7`               | Cormorant Garamond | 400   | 0.01em      |
| **Small**   | `0.875rem`                      | Inter              | 400   | 0.02em      |
| **Script**  | `clamp(1.5rem, 4vw, 3rem)`     | Great Vibes        | 400   | normal      |

> **Catatan:** Tinggi baris body menggunakan 1.7 untuk kenyamanan membaca teks romantis yang panjang. Teks script (Great Vibes) hanya untuk elemen dekoratif, bukan konten panjang.

## 7. Gaya Komponen

### 💐 Tombol Utama (CTA)
- Bentuk: Pill / sudut sangat bulat (`border-radius: 999px`)
- Background: Gradien deep rose → dusty rose
- Teks: Putih, font Inter, bobot 600, ukuran 0.9rem
- Padding: `0.875rem 2.5rem`
- Hover: Scale(1.04), bayangan naik, shimmer emas halus
- Aktif: Scale(0.98), bayangan turun
- Transisi: `var(--transition-bounce)`

### 🌷 Tombol Sekunder
- Outline: 1.5px border dusty rose
- Teks: Deep rose, font Inter, bobot 500
- Background: Transparan
- Hover: Background rose blush halus, border lebih kuat
- Transisi: `var(--transition-gentle)`

### 🎴 Kartu
- Background: Pure white
- Border: `var(--border-light)`
- Border radius: `var(--border-radius-card)` (1rem)
- Bayangan: `var(--shadow-card)`
- Hover: Bayangan naik ke `var(--shadow-elevated)`, translateY(-4px)
- Overflow: Hidden (untuk gambar di atas kartu)
- Padding konten: `1.5rem`

### ✉️ Kartu Undangan (Spesial)
- Semua properti Kartu di atas, ditambah:
- Border: `var(--border-gold)` — aksen emas
- Corner ornament: SVG bunga di 4 sudut
- Background subtle: Tekstur kertas linen
- Bayangan: `var(--shadow-gold-glow)` saat hover

### 📝 Kolom Input
- Label: Di atas field, font Inter 0.875rem, warna muted brown
- Border: 1px solid dusty rose (opacity 50%)
- Border radius: `var(--border-radius-soft)` (0.75rem)
- Fokus: Ring 2px deep rose, offset 2px, background warm ivory
- Placeholder: Dusty rose italic
- Error: Teks merah semantik (#DC3545) di bawah field

### 🧭 Navigasi
- Background: Warm ivory dengan backdrop-blur(12px) saat scroll
- Font: Inter, bobot 500, ukuran 0.875rem
- Item aktif: Warna deep rose, underline animasi dari tengah
- Logo/Nama: Playfair Display, bobot 700
- Transisi scroll: Bayangan muncul setelah 50px scroll

### 🦴 Skeleton Loading
- Warna dasar: Rose blush
- Shimmer: Gradien dusty rose bergerak dari kiri ke kanan
- Border radius: Mengikuti komponen target
- Animasi: `shimmer 1.5s ease infinite`

### 🫧 Status Kosong
- Ilustrasi: SVG bunga/hati yang lembut
- Teks: Cormorant Garamond, italic, warna muted brown
- Tombol aksi: Tombol sekunder kecil

## 8. Ornamen & Dekorasi

### Pembatas Section
```
✿ ─────── ❀ ─────── ✿
```
Implementasi: SVG garis horizontal dengan elemen bunga di tengah dan ujung. Warna champagne gold. Lebar maksimum 200px. Margin vertikal 3rem.

### Ornamen Sudut Kartu
SVG peony/eucalyptus kecil di sudut kartu undangan. Opacity 0.3 saat idle, 0.6 saat hover. Ukuran: 60px × 60px.

### Pola Background
- Pola titik-titik halus (dot pattern) dengan opacity 0.03
- Tekstur kertas linen untuk section undangan
- Gradien radial soft di belakang hero section

## 9. Prinsip Tata Letak

- **Grid:** CSS Grid. Lebar maksimum: 1200px, centered. Padding samping: `clamp(1rem, 4vw, 2rem)`.
- **Ritme Spasi:** Harmonis. Unit dasar: `0.5rem` (8px). Kelipatan: 8, 16, 24, 32, 48, 64, 96.
- **Spasi Antar Section:** `clamp(4rem, 8vw, 8rem)`.
- **Tata Letak Hero:** Full-screen centered, nama pasangan besar di tengah, countdown di bawah.
- **Tata Letak Galeri:** Grid masonry 2-3 kolom dengan gap 1rem, sudut membulat.
- **Tata Letak Cerita:** Timeline vertikal dengan garis champagne gold di tengah, kartu bergantian kiri-kanan.
- **Responsif:** Breakpoint utama di 768px (tablet) dan 480px (mobile). Semua multi-kolom → single column di mobile.
- **Z-Index:** Base(0) / Sticky nav(100) / Overlay(200) / Modal(300) / Toast(500).

## 10. Gerak & Animasi

### 🎬 Filosofi
Semua animasi harus terasa **lembut, mengalir, dan romantis** — seperti kelopak bunga jatuh di angin sepoi-sepoi. Tidak ada gerakan yang kasar atau tiba-tiba.

### Animasi Masuk
- Elemen: Fade in + translateY(24px → 0) dengan `ease-out` selama **600ms**
- Cascade: Stagger 120ms antar elemen dalam daftar
- Trigger: Intersection Observer saat elemen masuk viewport (threshold 0.15)

### Hover
- Kartu: translateY(-4px) + bayangan naik selama 250ms
- Tombol: Scale(1.04) + shimmer selama 300ms
- Link: Underline animasi dari tengah ke samping

### Animasi Dekoratif
- **Kelopak bunga jatuh:** Partikel SVG ringan, opacity 0.2–0.5, jatuh lambat dengan sedikit rotasi. Hanya di hero section. Maksimum 12 partikel aktif.
- **Sparkle/Glitter:** Titik-titik kecil champagne gold yang berkedip halus di area tertentu. CSS-only, tanpa canvas.
- **Hati melayang:** Animasi CSS micro di tombol RSVP saat hover.

### Transisi Halaman
- Fade + slide halus (350ms, ease-in-out)
- Prefers-reduced-motion: Semua animasi dimatikan, hanya opacity fade 200ms

### Performa
- **Hanya animasi:** `transform` dan `opacity`
- **Tidak boleh:** Animasi `width`, `height`, `top`, `left`, atau properti yang trigger layout
- **`will-change`:** Hanya pada elemen yang benar-benar di-animasikan

## 11. Daftar Periksa Implementasi

- ☐ Font terpasang: Playfair Display, Cormorant Garamond, Great Vibes, Inter
- ☐ Palet warna diterapkan sesuai token desain
- ☐ Gradien romantis di hero section
- ☐ Ornamen bunga SVG di kartu undangan
- ☐ Pembatas section dekoratif (garis bunga emas)
- ☐ Animasi masuk dengan Intersection Observer
- ☐ Hover effect pada kartu dan tombol
- ☐ Animasi kelopak bunga jatuh (hero only)
- ☐ Responsif di semua breakpoint (desktop, tablet, mobile)
- ☐ Prefers-reduced-motion dihormati
- ☐ Glassmorphism pada navigasi saat scroll
- ☐ Tipografi sesuai skala yang ditentukan
- ☐ Aksesibilitas: kontras warna memenuhi WCAG AA

## 12. Anti-Pola (Dilarang)

- ❌ **Tidak ada warna gelap sebagai latar utama** — tema ini hangat dan terang
- ❌ **Tidak ada font blackletter/gothic** — gunakan serif elegan atau script manis
- ❌ **Tidak ada emoji di UI produksi** — gunakan ikon SVG custom atau Lucide icons
- ❌ **Tidak ada efek dramatis (asap, api, petir)** — jaga suasana lembut dan romantis
- ❌ **Tidak ada warna neon atau saturasi >85%** — palet harus pastel dan kalem
- ❌ **Tidak ada tata letak 3 kolom rata** — gunakan asimetris atau timeline
- ❌ **Tidak ada `h-screen`** — gunakan `min-h-[100dvh]`
- ❌ **Tidak ada placeholder "Lorem ipsum"** — gunakan teks Indonesia yang sesuai konteks pernikahan
- ❌ **Tidak ada gambar eksternal yang rusak** — gunakan generate_image atau SVG sebaris
- ❌ **Tidak ada klise AI:** "Elevate", "Seamless", "Unleash", "Next-Gen"
- ❌ **Tidak ada animasi >800ms** kecuali partikel dekoratif background

## 13. Konteks & Tujuan

**Romantic Wedding Bliss** adalah sistem desain untuk platform undangan pernikahan digital. Setiap halaman dan komponen harus memancarkan kebahagiaan, cinta, dan keindahan — membuat pasangan dan tamu merasa spesial saat membuka undangan.

### Kasus Penggunaan
- Undangan pernikahan digital (halaman utama)
- RSVP form
- Galeri foto pre-wedding
- Cerita cinta (love story timeline)
- Info acara & lokasi
- Ucapan & doa dari tamu

### Teknologi
- Next.js (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion (animasi)
- Google Fonts (Playfair Display, Cormorant Garamond, Great Vibes, Inter)