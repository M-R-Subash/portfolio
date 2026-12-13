"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaXmark } from "react-icons/fa6";
import { PROJECTS, type Project } from "@/components/Data";
import Tilt from "../Tilt";

const STATUS: Record<string, string> = {
  "YS LEADGEN": "live / production",
  "YS DESK": "live / production",
  "CHENDUR DIGITALS": "live / client work",
  "YS ACADEMY": "live / redesign",
  VINMAGAL: "live / e-commerce",
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (!active) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  return (
    <section id="projects" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="j-mono text-[10px] text-emerald-300/80">04 / the builds</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-black leading-[0.9] tracking-[-0.03em]">
              THINGS
              <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(190,210,245,0.45)" }}>
                SHIPPED
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300/75">
            Live client sites and production builds. Click any card to read the short case
            note, then visit the real thing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
              className={index % 3 === 1 ? "lg:mt-10" : index % 3 === 2 ? "lg:mt-20" : ""}
            >
              <Tilt className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className="j-card group flex h-full w-full flex-col p-3 text-left"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border border-white/10">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover opacity-80 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                    <span className="absolute left-2 top-2 border border-white/20 bg-[#05060a]/70 px-2 py-1 font-mono text-[8px] tracking-widest text-slate-300 backdrop-blur">
                      {String(index + 1).padStart(3, "0")}
                    </span>
                    <span className="absolute bottom-2 right-2 flex translate-y-2 items-center gap-2 bg-[#05060a]/80 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-sky-200 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Open
                      <FaArrowUpRightFromSquare />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-mono text-sm font-bold tracking-[0.16em] text-slate-100">
                        {project.name}
                      </h3>
                      <span className="shrink-0 rounded-full border border-emerald-400/25 px-2 py-0.5 font-mono text-[7px] uppercase tracking-wider text-emerald-300/90">
                        {STATUS[project.name] ?? "live"}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-slate-500">
                      {project.tools}
                    </p>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-300/75">
                      {project.description}
                    </p>
                  </div>
                </button>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020307]/80 p-4 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.name}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="j-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center border border-white/15 bg-[#05060a]/80 text-slate-300 transition-colors hover:border-sky-300 hover:text-white"
              >
                <FaXmark />
              </button>

              <p className="j-mono text-[9px] text-sky-300/80">{STATUS[active.name] ?? "live"}</p>
              <h3 className="mt-2 pr-10 text-3xl font-black tracking-tight text-white">
                {active.name}
              </h3>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden border border-white/10">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300/85">{active.description}</p>

              <div className="mt-5 border-l-2 border-sky-400/60 pl-4">
                <p className="j-mono text-[8px] text-slate-500">hardest part</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{active.hardestBug}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {active.tools.split(",").map((tool) => (
                  <span key={tool} className="j-chip">
                    {tool.trim()}
                  </span>
                ))}
              </div>

              <a
                href={active.link}
                target="_blank"
                rel="noopener noreferrer"
                className="j-btn j-btn-solid mt-6"
              >
                Visit the live site
                <FaArrowUpRightFromSquare className="text-[11px]" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
