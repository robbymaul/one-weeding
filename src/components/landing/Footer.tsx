export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[rgba(192,192,192,0.1)]">
      {/* Gothic divider at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--blood-red)] to-transparent opacity-50" />

      <div className="container-main section-spacing pb-8">
        <div className="flex flex-col items-center text-center gap-6">
          {/* Logo */}
          <h2 className="font-gothic text-3xl text-glow">
            One Weeding
          </h2>

          {/* Tagline */}
          <p className="text-body text-[var(--muted)] max-w-md">
            Undangan pernikahan digital untuk masa depan yang indah
          </p>

          {/* Decorative divider */}
          <div className="flex items-center gap-4">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[var(--silver)]" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blood-red)" strokeWidth="2" opacity="0.6">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[var(--silver)]" />
          </div>

          {/* Copyright */}
          <p className="text-small text-[var(--muted)] opacity-60">
            &copy; {currentYear} One Weeding. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
