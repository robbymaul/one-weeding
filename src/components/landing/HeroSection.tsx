export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden smoke-bg"
    >
      {/* Gothic architectural lines background */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="720" y2="900" stroke="#C0C0C0" strokeWidth="0.5" />
          <line x1="1440" y1="0" x2="720" y2="900" stroke="#C0C0C0" strokeWidth="0.5" />
          <line x1="720" y1="0" x2="720" y2="900" stroke="#C0C0C0" strokeWidth="0.5" />
          <ellipse cx="720" cy="200" rx="400" ry="180" fill="none" stroke="#C0C0C0" strokeWidth="0.5" />
          <path d="M320 0 Q720 400 1120 0" fill="none" stroke="#8B0000" strokeWidth="0.3" opacity="0.5" />
        </svg>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--onyx-black)]" />

      {/* Content */}
      <div className="relative z-10 container-main text-center stagger-children">
        {/* Decorative top line */}
        <div className="animate-fade-in-up opacity-0 mb-8">
          <div className="inline-flex items-center gap-4">
            <span className="block w-16 h-px bg-gradient-to-r from-transparent to-[var(--silver)]" />
            <span className="text-small text-[var(--silver)] tracking-[0.2em] uppercase">
              Undangan Pernikahan Digital
            </span>
            <span className="block w-16 h-px bg-gradient-to-l from-transparent to-[var(--silver)]" />
          </div>
        </div>

        {/* Main title */}
        <h1 className="animate-fade-in-up opacity-0 font-gothic text-hero text-glow mb-6">
          One Weeding
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up opacity-0 text-h2 text-[var(--silver)] max-w-2xl mx-auto mb-4 font-light">
          Undangan pernikahan digital untuk masa depan yang indah
        </p>

        {/* Description */}
        <p className="animate-fade-in-up opacity-0 text-body text-[var(--muted)] max-w-lg mx-auto mb-10 opacity-80">
          Buat dan bagikan momen bahagia Anda dengan elegan melalui undangan online yang modern dan personal.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contoh-undangan" className="btn-primary animate-pulse-glow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
            Buat Undangan
          </a>
          <a href="#contoh-undangan" className="btn-secondary">
            Lihat Contoh
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in opacity-0 mt-16" style={{ animationDelay: "600ms" }}>
          <div className="flex flex-col items-center gap-2 text-[var(--silver)] opacity-50">
            <span className="text-small">Gulir ke bawah</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-bounce">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
