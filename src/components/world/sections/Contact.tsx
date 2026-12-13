"use client";

import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

const RESUME_URL = "/Fresher%20-%20Frontend%20Developer%20-%20Subash%20M%20R.pdf";

export default function Contact() {
  return (
    <section id="contact" className="relative px-5 pb-12 pt-28 sm:px-8 sm:pt-36">
      <div className="mx-auto w-full max-w-[1180px]">
        <p className="j-mono text-[10px] text-sky-300/80">05 / the handshake</p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-4 text-[clamp(2.8rem,9vw,7rem)] font-black leading-[0.86] tracking-[-0.04em]"
        >
          GOT A
          <br />
          <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(190,210,245,0.5)" }}>
            BUILD IN MIND?
          </span>
        </motion.h2>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="max-w-md text-sm leading-relaxed text-slate-300/80">
              I am open to frontend and full stack work, freelance builds and CMS projects.
              Send a mail with the idea and the timeline. I answer fast.
            </p>

            <a
              href="mailto:mrsubash1615@gmail.com"
              className="group mt-6 inline-flex items-center gap-3 font-mono text-sm tracking-[0.1em] text-sky-200 transition-colors hover:text-white sm:text-lg"
            >
              mrsubash1615@gmail.com
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:mrsubash1615@gmail.com" className="j-btn j-btn-solid">
                <FaEnvelope className="text-[11px]" />
                Mail me
              </a>
              <a href={RESUME_URL} download className="j-btn">
                <FaDownload className="text-[11px]" />
                Download CV
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <a
              href="https://github.com/M-R-Subash"
              target="_blank"
              rel="noopener noreferrer"
              className="j-card flex items-center justify-between p-4 transition-colors hover:border-sky-400/40"
            >
              <span className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-slate-200">
                <FaGithub className="text-base text-slate-400" />
                GitHub
              </span>
              <span className="j-mono text-[8px] text-slate-500">M-R-Subash</span>
            </a>
            <a
              href="https://www.linkedin.com/in/m-r-subash-b676a0291"
              target="_blank"
              rel="noopener noreferrer"
              className="j-card flex items-center justify-between p-4 transition-colors hover:border-sky-400/40"
            >
              <span className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-slate-200">
                <FaLinkedin className="text-base text-slate-400" />
                LinkedIn
              </span>
              <span className="j-mono text-[8px] text-slate-500">m-r-subash</span>
            </a>
            <a
              href="/desk"
              className="j-card flex items-center justify-between p-4 transition-colors hover:border-emerald-400/40"
            >
              <span className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-slate-200">
                <span className="j-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Bonus: the 3 AM desk
              </span>
              <span className="j-mono text-[8px] text-emerald-300/80">enter</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="j-mono text-[8px] text-slate-500">
            © 2026 subash m r — built with next.js, three.js and framer motion
          </p>
          <p className="j-mono text-[8px] text-slate-600">
            coimbatore, india / gmt +5:30
          </p>
        </div>
      </div>
    </section>
  );
}
