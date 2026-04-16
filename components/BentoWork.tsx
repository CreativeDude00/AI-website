"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Nova Atelier — Spring Campaign",
    chip: "Commercial",
    span: "md:col-span-2 md:row-span-2",
    gradient:
      "linear-gradient(135deg,#0a84ff 0%,#64b5ff 40%,#c9e4ff 80%,#ffffff 100%)",
    duration: "00:45",
  },
  {
    title: "Kyto Labs — Founder Avatar",
    chip: "Avatar",
    span: "",
    gradient: "linear-gradient(135deg,#1a1f3a 0%,#2d4580 50%,#64b5ff 100%)",
    duration: "01:20",
  },
  {
    title: "Parallax — Scene 04",
    chip: "Film",
    span: "",
    gradient: "linear-gradient(135deg,#3a1a5a 0%,#0a84ff 50%,#ffcce0 100%)",
    duration: "02:14",
  },
  {
    title: "Obsidian & Co — UGC Drop",
    chip: "UGC",
    span: "md:col-span-2",
    gradient:
      "linear-gradient(135deg,#ffb8d9 0%,#64b5ff 50%,#0a84ff 100%)",
    duration: "00:18",
  },
  {
    title: "Meridian — Launch Reel",
    chip: "Commercial",
    span: "",
    gradient: "linear-gradient(135deg,#0a1a3a 0%,#0a84ff 70%,#c9e4ff 100%)",
    duration: "00:30",
  },
  {
    title: "Helix — Investor Film",
    chip: "Film",
    span: "",
    gradient: "linear-gradient(135deg,#1a3a6a 0%,#64b5ff 50%,#f7f9fc 100%)",
    duration: "03:02",
  },
];

export default function BentoWork() {
  return (
    <section id="work" className="relative px-6 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3">
              <span className="inline-block h-[6px] w-[6px] rounded-full bg-azure" />
              Selected work
            </p>
            <h2 className="display text-[clamp(40px,5.5vw,72px)] text-ink">
              Proof lives{" "}
              <span className="italic-display text-azure">in the frame.</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="glass glass-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-ink"
          >
            Full case studies
            <span aria-hidden>→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-4 md:grid-rows-[repeat(3,minmax(220px,1fr))]">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.06,
                ease: [0.2, 0.8, 0.2, 1],
              }}
              className={`glass glass-hover group relative overflow-hidden p-3 ${p.span}`}
            >
              <div
                className="relative h-full min-h-[220px] overflow-hidden rounded-[18px]"
                style={{ background: p.gradient }}
              >
                {/* moving specular */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-60 transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background:
                      "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.4) 0%, transparent 50%)",
                  }}
                />
                {/* chip */}
                <span className="absolute left-3 top-3 rounded-full bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink backdrop-blur-md">
                  {p.chip}
                </span>
                {/* duration */}
                <span className="absolute right-3 top-3 rounded-full bg-black/35 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                  {p.duration}
                </span>
                {/* Watch CTA */}
                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-ink opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  Watch
                  <span aria-hidden>→</span>
                </span>
                {/* Title */}
                <div className="absolute bottom-3 left-3 max-w-[70%] text-[15px] font-semibold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
                  {p.title}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
