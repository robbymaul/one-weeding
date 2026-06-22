const examples = [
  {
    id: 1,
    names: "Andi & Sari",
    date: "12 Januari 2026",
    theme: "Rose Garden",
    accentColor: "#C97B84",
    bgGradient: "linear-gradient(135deg, #F9E4E4, #E6D7F1)",
  },
  {
    id: 2,
    names: "Budi & Rina",
    date: "28 Februari 2026",
    theme: "Golden Elegance",
    accentColor: "#D4AF37",
    bgGradient: "linear-gradient(135deg, #FFF8F0, #F9E4E4)",
  },
  {
    id: 3,
    names: "Dimas & Putri",
    date: "15 Maret 2026",
    theme: "Sage Romance",
    accentColor: "#B7C9A8",
    bgGradient: "linear-gradient(135deg, #E8F0E2, #FFF8F0)",
  },
  {
    id: 4,
    names: "Fajar & Dewi",
    date: "5 April 2026",
    theme: "Lavender Dreams",
    accentColor: "#B8A0D2",
    bgGradient: "linear-gradient(135deg, #E6D7F1, #F9E4E4)",
  },
];

export function ExamplesSection() {
  return (
    <section
      id="contoh-undangan"
      className="relative section-spacing"
      style={{ background: "var(--soft-lavender)" }}
    >
      {/* Section header */}
      <div className="container-main text-center mb-16">
        <span className="text-small text-[var(--deep-rose)] tracking-[0.2em] uppercase block mb-4">
          Inspirasi
        </span>
        <h2 className="text-h1 mb-4">
          Contoh Undangan
        </h2>
        <p className="text-body mx-auto">
          Pilih dari berbagai desain undangan pernikahan digital yang romantis dan elegan
        </p>
        {/* Floral divider */}
        <div className="wedding-divider">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--champagne-gold)">
            <path d="M12 2C12 2 8 6 8 10c0 2.2 1.8 4 4 4s4-1.8 4-4c0-4-4-8-4-8z" />
            <path d="M12 22C12 22 8 18 8 14c0-2.2 1.8-4 4-4s4 1.8 4 4c0 4-4 8-4 8z" />
            <path d="M2 12C2 12 6 8 10 8c2.2 0 4 1.8 4 4s-1.8 4-4 4c-4 0-8-4-8-4z" />
            <path d="M22 12C22 12 18 8 14 8c-2.2 0-4 1.8-4 4s1.8 4 4 4c4 0 8-4 8-4z" />
          </svg>
        </div>
      </div>

      {/* Cards grid — 2x2 */}
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {examples.map((item, index) => (
          <div
            key={item.id}
            className="card group cursor-pointer"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            {/* Card visual area */}
            <div
              className="relative h-56 md:h-64 flex items-center justify-center overflow-hidden"
              style={{ background: item.bgGradient }}
            >
              {/* Corner floral ornaments (top-left, bottom-right) */}
              <svg className="absolute top-3 left-3 w-[50px] h-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-300" viewBox="0 0 60 60" fill="none">
                <path d="M5 5 Q30 5 30 30 Q5 30 5 5Z" stroke={item.accentColor} strokeWidth="1" fill="none" />
                <circle cx="15" cy="15" r="4" fill={item.accentColor} opacity="0.3" />
                <circle cx="10" cy="22" r="2.5" fill={item.accentColor} opacity="0.2" />
                <circle cx="22" cy="10" r="2.5" fill={item.accentColor} opacity="0.2" />
              </svg>
              <svg className="absolute bottom-3 right-3 w-[50px] h-[50px] opacity-20 group-hover:opacity-40 transition-opacity duration-300 rotate-180" viewBox="0 0 60 60" fill="none">
                <path d="M5 5 Q30 5 30 30 Q5 30 5 5Z" stroke={item.accentColor} strokeWidth="1" fill="none" />
                <circle cx="15" cy="15" r="4" fill={item.accentColor} opacity="0.3" />
                <circle cx="10" cy="22" r="2.5" fill={item.accentColor} opacity="0.2" />
                <circle cx="22" cy="10" r="2.5" fill={item.accentColor} opacity="0.2" />
              </svg>

              {/* Names display */}
              <div className="relative text-center z-10">
                <p className="font-display text-3xl md:text-4xl text-[var(--charcoal)] mb-2" style={{ fontWeight: 700 }}>
                  {item.names}
                </p>
                <p className="text-small text-[var(--muted-brown)]">{item.date}</p>
              </div>
            </div>

            {/* Card info */}
            <div className="p-5 flex items-center justify-between" style={{ background: "var(--pure-white)" }}>
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--charcoal)] mb-1">
                  {item.theme}
                </h3>
                <p className="text-small text-[var(--muted-brown)]">
                  {item.names}
                </p>
              </div>
              <span className="text-[var(--deep-rose)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="container-main text-center mt-12">
        <a href="#" className="btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          Buat Undangan Sekarang
        </a>
      </div>
    </section>
  );
}
