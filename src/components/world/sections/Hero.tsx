"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload, FaArrowDown } from "react-icons/fa";
import Tilt from "../Tilt";

const ROLES = ["Frontend Developer", "Full Stack Intern", "CMS Developer", "React Developer"];
const RESUME_URL = "/Fresher%20-%20Frontend%20Developer%20-%20Subash%20M%20R.pdf";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [loop, setLoop] = useState(0);
  const [wait, setWait] = useState(140);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textFade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  useEffect(() => {
    const current = ROLES[loop % ROLES.length];
    const done = text === current;
    const empty = text === "";

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        setWait(done ? 1700 : 65);
        if (done) setDeleting(true);
      } else {
        setText(current.slice(0, Math.max(0, text.length - 1)));
        setWait(empty ? 320 : 32);
        if (empty) {
          setDeleting(false);
          setLoop((value) => value + 1);
        }
      }
    }, wait);

    return () => clearTimeout(timer);
  }, [text, deleting, loop, wait]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh items-center px-5 pb-24 pt-28 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-14 lg:grid-cols-[1.12fr_0.88fr]">
        <motion.div style={{ y: textY, opacity: textFade }}>
          <div className="j-chip mb-7">
            <span className="j-pulse inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open to frontend roles
          </div>

          <p className="j-mono text-[10px] text-sky-300/80">
            subash m r / coimbatore, india
          </p>

          <h1 className="mt-5 text-[clamp(3.4rem,10vw,7.2rem)] font-black leading-[0.86] tracking-[-0.045em]">
            <span className="block">SUBASH</span>
            <span
              className="block text-transparent"
              style={{ WebkitTextStroke: "1px rgba(190, 210, 245, 0.5)" }}
            >
              M R
            </span>
          </h1>

          <p className="mt-6 h-8 font-mono text-sm tracking-[0.16em] text-sky-100/90 sm:text-base">
            <span className="text-sky-400/60">&gt;</span> {text}
            <span className="ml-1 animate-pulse">_</span>
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/80">
            I build responsive websites and web apps with React, TypeScript, WordPress and
            Shopify. I care about fast pages, clean layouts and small details that make a site
            feel alive.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="j-btn j-btn-solid">
              <FaArrowDown className="text-[11px]" />
              Start the journey
            </a>
            <a href={RESUME_URL} download className="j-btn">
              <FaDownload className="text-[11px]" />
              Download CV
            </a>
            <a
              href="https://github.com/M-R-Subash"
              target="_blank"
              rel="noopener noreferrer"
              className="j-btn px-3"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/m-r-subash-b676a0291"
              target="_blank"
              rel="noopener noreferrer"
              className="j-btn px-3"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        <motion.div style={{ y: imageY }} className="relative mx-auto w-full max-w-sm">
          <Tilt className="j-card relative p-3">
            <div className="relative aspect-square overflow-hidden border border-white/10 bg-slate-900">
              <Image
                src="/profile.webp"
                alt="Subash M R"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 380px"
                className="object-cover opacity-90 grayscale transition-all duration-700 hover:scale-105 hover:opacity-100 hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060a] via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <span className="j-mono text-[9px] text-sky-200/80">id: subash.mr</span>
                <span className="j-mono text-[9px] text-slate-400">2026</span>
              </div>
            </div>
          </Tilt>

          <div className="j-chip absolute -left-4 top-8 hidden shadow-2xl sm:flex">
            5 live sites
          </div>
          <div className="j-chip absolute -right-5 bottom-10 hidden shadow-2xl sm:flex">
            <span className="j-pulse inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
            building in production
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="j-mono text-[8px] text-slate-500">scroll</span>
        <span className="j-scroll-line block h-10 w-px bg-gradient-to-b from-sky-400/80 to-transparent" />
      </div>
    </section>
  );
}
