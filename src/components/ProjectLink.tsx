"use client";

import { useState } from "react";
import { FaLocationArrow } from "react-icons/fa";
import ScrambleText from "./ScrambleText";

type ProjectLinkProps = {
  href: string;
};

/** Launch button: the only part of the project card that needs the browser. */
const ProjectLink = ({ href }: ProjectLinkProps) => {
  const [hovered, setHovered] = useState(false);

  if (href === "#") {
    return (
      <div className="w-full flex items-center justify-center gap-2 border border-zinc-200 dark:border-zinc-900 bg-transparent text-zinc-400 dark:text-zinc-500 py-2.5 font-mono text-[10px] font-extrabold tracking-wider transition-all duration-300 rounded-none cursor-not-allowed uppercase">
        <span>LOCAL PREVIEW ONLY</span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cyber-btn w-full flex items-center justify-center gap-2 border border-zinc-900 bg-zinc-900 text-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 hover:bg-zinc-800 dark:hover:bg-zinc-800 py-2.5 font-mono text-[10px] font-extrabold rounded-none uppercase"
    >
      <span className="btn-corner btn-corner-tl"></span>
      <span className="btn-corner btn-corner-tr"></span>
      <span className="btn-corner btn-corner-bl"></span>
      <span className="btn-corner btn-corner-br"></span>
      <span>
        <ScrambleText text="LAUNCH PROJECT" trigger={hovered} />
      </span>
      <FaLocationArrow className="text-[8px]" />
    </a>
  );
};

export default ProjectLink;
