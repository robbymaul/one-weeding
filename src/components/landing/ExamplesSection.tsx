const examples = [
  {
    id: 1,
    names: "Andi & Sari",
    date: "12 Januari 2026",
    theme: "Elegance in Black",
    gradient: "from-[#480048] to-[#1A1A1A]",
  },
  {
    id: 2,
    names: "Budi & Rina",
    date: "28 Februari 2026",
    theme: "Royal Crimson",
    gradient: "from-[#8B0000] to-[#1A1A1A]",
  },
  {
    id: 3,
    names: "Dimas & Putri",
    date: "15 Maret 2026",
    theme: "Silver Romance",
    gradient: "from-[#2A2A2A] to-[#1A1A1A]",
  },
  {
    id: 4,
    names: "Fajar & Dewi",
    date: "5 April 2026",
    theme: "Midnight Garden",
    gradient: "from-[#0A2A0A] to-[#1A1A1A]",
  },
];

export function ExamplesSection() {
  return (
    <section
      id="contoh-undangan"
      className="relative section-spacing"
      style={{ background: "var(--surface)" }}
    >
      {/* Section header */}
      <div className="container-main text-center mb-16">
        <span className="text-small text-[var(--blood-red)] tracking-[0.2em] uppercase block mb-4">
          Inspirasi
        </span>
        <h2 className="font-gothic text-h1 text-glow-silver mb-4">
          Contoh Undangan
        </h2>
        <p className="text-body text-[var(--muted)] mx-auto">
          Pilih dari berbagai desain undangan pernikahan digital yang elegan dan modern
        </p>
        <hr className="gothic-divider max-w-md mx-auto" />
      </div>

      {/* Cards grid — 2x2 asymmetric */}
      <div className="container-main grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {examples.map((item, index) => (
          <div
            key={item.id}
            className="card group cursor-pointer"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Card visual area */}
            <div
              className={`relative h-56 md:h-64 bg-gradient-to-br ${item.gradient} flex items-center justify-center overflow-hidden`}
            >
              {/* Decorative gothic arch */}
              <svg
                className="absolute inset-0 w-full h-full opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.12]"
                viewBox="0 0 600 400"
                preserveAspectRatio="none"
              >
                <path
                  d="M100 400 Q100 100 300 50 Q500 100 500 400"
                  fill="none"
                  stroke="#C0C0C0"
                  strokeWidth="1"
                />
                <path
                  d="M150 400 Q150 150 300 100 Q450 150 450 400"
                  fill="none"
                  stroke="#C0C0C0"
                  strokeWidth="0.5"
                />
                <circle cx="300" cy="50" r="30" fill="none" stroke="#C0C0C0" strokeWidth="0.5" />
              </svg>

              {/* Names display */}
              <div className="relative text-center z-10">
                <p className="font-gothic text-3xl md:text-4xl text-[var(--off-white)] text-glow mb-2">
                  {item.names}
                </p>
                <p className="text-small text-[var(--silver)]">{item.date}</p>
              </div>
            </div>

            {/* Card info */}
            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="text-h2 text-[var(--off-white)] mb-1 text-base font-semibold">
                  {item.theme}
                </h3>
                <p className="text-small text-[var(--muted)]">
                  {item.names}
                </p>
              </div>
              <span className="text-[var(--silver)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Buat Undangan Sekarang
        </a>
      </div>
    </section>
  );
}
