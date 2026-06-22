export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative"
      style={{ background: "var(--rose-blush)" }}
    >
      {/* Gold divider at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--champagne-gold)] to-transparent opacity-60" />

      <div className="container-main section-spacing pb-8">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Logo */}
          <h2 className="font-display text-3xl text-[var(--charcoal)]" style={{ fontWeight: 700 }}>
            One Weeding
          </h2>

          {/* Tagline */}
          <p className="text-body max-w-md">
            Undangan pernikahan digital untuk masa depan yang indah
          </p>

          {/* Floral heart divider */}
          <div className="flex items-center gap-4">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[var(--champagne-gold)]" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--deep-rose)" opacity="0.6">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[var(--champagne-gold)]" />
          </div>

          {/* Copyright */}
          <p className="text-small text-[var(--muted-brown)] opacity-60">
            &copy; {currentYear} One Weeding. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
