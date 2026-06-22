export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden bg-hero-gradient dot-pattern"
    >
      {/* Falling petals — max 12 per DESIGN.md */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="petal">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 6 8 6 14c0 3.3 2.7 6 6 6s6-2.7 6-6c0-6-6-12-6-12z"
              fill="var(--dusty-rose)"
              opacity="0.6"
            />
          </svg>
        </div>
      ))}

      {/* Sparkle dots */}
      <div className="sparkle-dot" style={{ top: "15%", left: "20%", animationDelay: "0s" }} />
      <div className="sparkle-dot" style={{ top: "30%", right: "15%", animationDelay: "1s" }} />
      <div className="sparkle-dot" style={{ top: "60%", left: "10%", animationDelay: "2s" }} />
      <div className="sparkle-dot" style={{ top: "25%", right: "30%", animationDelay: "1.5s" }} />
      <div className="sparkle-dot" style={{ top: "70%", right: "20%", animationDelay: "0.5s" }} />

      {/* Soft radial glow behind content */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[var(--rose-blush)] opacity-40 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-main text-center stagger-children">
        {/* Decorative top label */}
        <div className="animate-fade-in-up opacity-0 mb-6">
          <div className="inline-flex items-center gap-4">
            <span className="block w-16 h-px bg-gradient-to-r from-transparent to-[var(--champagne-gold)]" />
            <span className="text-small text-[var(--muted-brown)] tracking-[0.2em] uppercase">
              Undangan Pernikahan Digital
            </span>
            <span className="block w-16 h-px bg-gradient-to-l from-transparent to-[var(--champagne-gold)]" />
          </div>
        </div>

        {/* Script accent text */}
        <p className="animate-fade-in-up opacity-0 text-script mb-2">
          Selamat Datang di
        </p>

        {/* Main title */}
        <h1 className="animate-fade-in-up opacity-0 text-hero mb-6">
          One Weeding
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up opacity-0 text-h2 text-[var(--muted-brown)] max-w-2xl mx-auto mb-4" style={{ fontWeight: 400 }}>
          Undangan pernikahan digital untuk masa depan yang indah
        </p>

        {/* Description */}
        <p className="animate-fade-in-up opacity-0 text-body mx-auto mb-10">
          Buat dan bagikan momen bahagia Anda dengan elegan melalui undangan online yang romantis dan personal.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contoh-undangan" className="btn-primary">
            {/* Heart icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Buat Undangan
          </a>
          <a href="#contoh-undangan" className="btn-secondary">
            Lihat Contoh
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in opacity-0 mt-16" style={{ animationDelay: "700ms" }}>
          <div className="flex flex-col items-center gap-2 text-[var(--muted-brown)] opacity-50">
            <span className="text-small">Gulir ke bawah</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-gentle-bounce">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
