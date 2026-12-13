import Link from "next/link";
import MagneticButton from "@/components/home/MagneticButton";
import CircleFill from "@/components/home/CircleFill";
import { LuArrowLeft } from "react-icons/lu";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f7f7f5] px-6 text-center text-[#141517] dark:bg-[#111215] dark:text-[#f2f2ef]">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-black/45 dark:text-white/45">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 max-w-xl text-5xl font-medium tracking-tight sm:text-7xl">
        Nothing to see here.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-black/60 dark:text-white/60 sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <div className="mt-9">
        <MagneticButton>
          <Link
            href="/"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#141517] px-7 py-3.5 text-sm font-medium text-[#f7f7f5] transition-colors duration-300 hover:text-white dark:bg-[#f2f2ef] dark:text-[#111215] dark:hover:text-white"
          >
            <CircleFill className="bg-[#3b66f5]" />
            <span className="relative z-10 flex items-center gap-2">
              <LuArrowLeft aria-hidden="true" className="h-3.5 w-3.5" /> Back to Portfolio
            </span>
          </Link>
        </MagneticButton>
      </div>
    </main>
  );
}
