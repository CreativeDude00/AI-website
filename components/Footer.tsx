import Logo from "./Logo";

const columns = [
  {
    title: "Services",
    links: [
      "Commercial Ad Videos",
      "Custom AI Avatars",
      "AI Film Scenes",
      "Automated UGC",
    ],
  },
  {
    title: "Studio",
    links: ["About", "Method", "Careers", "Press"],
  },
  {
    title: "Contact",
    links: [
      "studio@levelup.agency",
      "Book a call",
      "Partner inquiry",
      "Support",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative px-4 pb-6 pt-10 md:px-6">
      <div className="glass mx-auto max-w-7xl p-8 md:p-12">
        {/* top accent line */}
        <div
          aria-hidden
          className="absolute left-8 right-8 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(10,132,255,0.6), transparent)",
          }}
        />

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink/60">
              An AI creative studio for founders and brands who refuse to blend
              in.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {["In", "IG", "X", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="glass glass-hover flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-semibold text-ink"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[14px] text-ink/70 transition-colors hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-6 text-[12px] text-ink/50 md:flex-row md:items-center">
          <div>
            &copy; {new Date().getFullYear()} Level Up Agency. All rights
            reserved.
          </div>
          <div className="italic-display text-[13px]">
            Crafted with care, one frame at a time.
          </div>
        </div>
      </div>
    </footer>
  );
}
