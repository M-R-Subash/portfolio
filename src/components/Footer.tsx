"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";

const EMAIL = "subashmr1301@gmail.com";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setLocalTime("");
      }
    };
    updateTime();
    const id = window.setInterval(updateTime, 30000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#141517] px-6 pb-10 pt-24 text-[#f7f7f5] dark:bg-[#0b0c0e] sm:px-12 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-5">
          <div className="relative h-14 w-14 overflow-hidden rounded-full sm:h-20 sm:w-20">
            <Image src="/profile.webp" alt="Subash M R" fill sizes="80px" className="object-cover" />
          </div>
          <h2 className="text-4xl font-medium leading-none tracking-tight sm:text-7xl">
            Let&apos;s work
            <br />
            together
          </h2>
        </div>

        {/* Hairline divider with overlapping circular magnetic CTA */}
        <div className="relative my-16 flex items-center justify-end border-b border-white/15 pb-12 sm:my-20">
          <div className="sm:mr-16">
            <MagneticButton strength={0.35}>
              <button
                type="button"
                onClick={handleCopy}
                className="group relative grid h-36 w-36 place-items-center overflow-hidden rounded-full bg-[#3b66f5] text-sm font-medium text-white shadow-xl transition-colors duration-300 hover:text-[#141517] sm:h-44 sm:w-44"
              >
                <CircleFill className="bg-white" />
                <span className="relative z-10">{copied ? "Copied!" : "Get in touch"}</span>
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton strength={0.2}>
            <a
              href={`mailto:${EMAIL}`}
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/20 px-6 py-3.5 text-sm transition-colors duration-300 hover:border-transparent hover:text-[#141517]"
            >
              <CircleFill className="bg-white" />
              <span className="relative z-10">{EMAIL}</span>
            </a>
          </MagneticButton>

          <MagneticButton strength={0.2}>
            <a
              href="/Fresher - Frontend Developer - Subash M R.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/20 px-6 py-3.5 text-sm transition-colors duration-300 hover:border-transparent hover:text-[#141517]"
            >
              <CircleFill className="bg-white" />
              <span className="relative z-10">Download Resume ↗</span>
            </a>
          </MagneticButton>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <div className="flex items-center gap-8">
            <div>
              <p className="uppercase tracking-widest text-white/35">Version</p>
              <p className="mt-1 text-white/80">2026 © Edition</p>
            </div>
            {localTime && (
              <div>
                <p className="uppercase tracking-widest text-white/35">Local Time</p>
                <p className="mt-1 text-white/80">{localTime} IST</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-6 text-white/80">
            <a
              href="https://github.com/M-R-Subash"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/subash-m-r/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
