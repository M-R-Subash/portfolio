"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import MagneticButton from "./home/MagneticButton";
import CircleFill from "./home/CircleFill";
import { clientConfig } from "@/lib/config";
import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";

export default function Info() {
  const heroRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef);
  const reduceMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  // Continuous marquee that glides smoothly and reacts to scroll velocity
  const baseX = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-2.2, 0, 2.2], {
    clamp: true,
  });
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (
      reduceMotion ||
      !heroInView ||
      document.documentElement.classList.contains("theme-switching")
    ) {
      return;
    }
    const vf = velocityFactor.get();
    // Scroll down (vf > 0) reverses marquee right (+1); scroll up (vf < 0) moves left (-1)
    if (vf > 0.05) direction.current = 1;
    else if (vf < -0.05) direction.current = -1;

    let next = baseX.get() + direction.current * 2.8 * (delta / 1000);
    next += direction.current * Math.abs(vf) * 2.2 * (delta / 1000);

    // Wrap cleanly across two identical halves (-50% to 0%)
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const marqueeX = useTransform(baseX, (v) => `${v}%`);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[calc(100vh-88px)] flex-col justify-between overflow-hidden pb-6 pt-8 sm:pt-14"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 px-6 sm:px-12 lg:grid-cols-12">
        {/* Left: Portrait with clip-path curtain reveal & scroll parallax */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, clipPath: "inset(100% 0% 0% 0% round 1rem)" }
          }
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 1rem)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="lg:col-span-5"
        >
          <div className="group relative aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-2xl bg-black/5 dark:bg-white/5">
            <motion.div
              style={{ y: reduceMotion ? 0 : imageY }}
              className="relative -top-[6%] h-[112%] w-full"
            >
              <Image
                src="/profile.webp"
                alt="Subash M R"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 360px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          </div>

          <div className="mt-3.5 flex w-full max-w-[22rem] items-baseline justify-between border-t border-black/10 pt-3 dark:border-white/10">
            <span className="text-sm font-medium tracking-tight text-black/85 dark:text-white/85">
              Subash M R
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-black/45 dark:text-white/45">
              Full Stack Dev
            </span>
          </div>
        </motion.div>

        {/* Right: Clean editorial intro */}
        <div className="lg:col-span-7">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium uppercase tracking-[0.22em] text-black/50 dark:text-white/50"
          >
            <span>Located in Coimbatore, India</span>
            <span aria-hidden="true" className="text-black/20 dark:text-white/20">
              ·
            </span>
            <span className="inline-flex items-center gap-2 text-black/70 dark:text-white/70">
              <span className="relative flex h-2 w-2">
                {clientConfig.openToWork && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    clientConfig.openToWork ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </span>
              {clientConfig.availabilityText}
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]"
          >
            Full Stack &amp; Next.js Developer crafting clean, fast web products.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-black/65 dark:text-white/65 sm:text-lg"
          >
            I&apos;m{" "}
            <span className="font-medium text-black dark:text-white">Subash M R</span> —{" "}
            {clientConfig.isWorking ? "currently" : "previously"} a{" "}
            <span className="text-black/85 dark:text-white/85">{clientConfig.currentRole}</span> at{" "}
            <span className="text-black/85 dark:text-white/85">{clientConfig.currentCompany}</span>
            , building full-stack web apps with Next.js, React, TypeScript, Prisma, SQL,
            WordPress, and Shopify.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#141517] px-7 py-3.5 text-sm font-medium text-[#f9f6f0] transition-colors duration-300 hover:text-white dark:bg-[#f2f2ef] dark:text-[#111215] dark:hover:text-white"
              >
                <CircleFill className="bg-[#3b66f5]" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Selected Work
                  <LuArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-black/15 px-7 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-transparent hover:text-[#f9f6f0] dark:border-white/20 dark:hover:text-[#111215]"
              >
                <CircleFill className="bg-[#141517] dark:bg-[#f2f2ef]" />
                <span className="relative z-10 flex items-center gap-2">
                  Resume <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom smooth kinetic name band */}
      <div className="mt-12 w-full overflow-hidden border-t border-black/10 pt-4 dark:border-white/10">
        <motion.div
          style={{ x: reduceMotion ? "0%" : marqueeX }}
          className="flex w-max whitespace-nowrap text-[14vw] font-medium leading-none tracking-tighter text-black/[0.07] select-none dark:text-white/[0.07] sm:text-[9vw]"
        >
          <div className="flex shrink-0">
            <span className="pr-10">Subash M R —</span>
            <span className="pr-10">Subash M R —</span>
            <span className="pr-10">Subash M R —</span>
          </div>
          <div aria-hidden="true" className="flex shrink-0">
            <span className="pr-10">Subash M R —</span>
            <span className="pr-10">Subash M R —</span>
            <span className="pr-10">Subash M R —</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
