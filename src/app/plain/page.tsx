import type { Metadata } from "next";
import Link from "next/link";
import {
  PROJECTS,
  educationData,
  experienceData,
  softSkills,
  technicalSkills,
} from "@/components/Data";
import { CONTACT } from "@/components/desk/contact";

export const metadata: Metadata = {
  title: "Subash M R | Frontend Developer (text version)",
  description:
    "The text version of Subash M R's portfolio: projects, experience, education, skills, and contact.",
};

const CV_PATH = "/Fresher%20-%20Frontend%20Developer%20-%20Subash%20M%20R.pdf";

/**
 * The whole portfolio as text. No 3D, no canvas, nothing to load.
 * This is the page search engines index, and the page a busy visitor can read in 30 seconds.
 */
export default function PlainPage() {
  return (
    <main className="min-h-screen bg-[#f4efe6] px-5 py-10 text-[#241f19] sm:px-8">
      <div className="mx-auto max-w-2xl">
        <header>
          <p className="font-mono text-[10px] tracking-[0.3em] text-[#7d7466]">TEXT VERSION</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Subash M R</h1>
          <p className="mt-1 text-[13px] text-[#5c5449]">
            Frontend developer · {CONTACT.location} · Full Stack Intern at YS Innovation
          </p>
          <p className="mt-4 text-[14px] leading-relaxed">
            I build fast, calm web pages for real clients with WordPress, Shopify, React and
            TypeScript. Currently open to frontend roles.
          </p>

          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11.5px]">
            <a className="underline underline-offset-4" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            <a
              className="underline underline-offset-4"
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="underline underline-offset-4"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a className="underline underline-offset-4" href={CV_PATH} download>
              CV (PDF)
            </a>
          </p>

          <p className="mt-3 font-mono text-[11px] text-[#7d7466]">
            Want the room?{" "}
            <Link className="underline underline-offset-4" href="/desk">
              Open the 3D version
            </Link>
          </p>
        </header>

        <section className="mt-10" aria-labelledby="projects">
          <h2 id="projects" className="font-mono text-[10px] tracking-[0.28em] text-[#7d7466]">
            PROJECTS
          </h2>
          <ul className="mt-3 space-y-5">
            {PROJECTS.map((project) => (
              <li key={project.name}>
                <h3 className="text-[15px] font-semibold">
                  <a
                    className="underline decoration-[#c9c1b4] underline-offset-4 hover:decoration-[#241f19]"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.name}
                  </a>
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#3f3a33]">
                  {project.description}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#7d7466]">{project.tools}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="experience">
          <h2 id="experience" className="font-mono text-[10px] tracking-[0.28em] text-[#7d7466]">
            EXPERIENCE
          </h2>
          {experienceData.map((job) => (
            <div key={job.id} className="mt-3">
              <h3 className="text-[15px] font-semibold">
                {job.degree} — {job.institution}
              </h3>
              <p className="font-mono text-[11px] text-[#7d7466]">{job.year}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-relaxed">
                {job.projects?.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-10" aria-labelledby="education">
          <h2 id="education" className="font-mono text-[10px] tracking-[0.28em] text-[#7d7466]">
            EDUCATION
          </h2>
          <ul className="mt-3 space-y-3">
            {educationData.map((entry) => (
              <li key={entry.id}>
                <h3 className="text-[14px] font-semibold">{entry.degree}</h3>
                <p className="text-[13px] text-[#3f3a33]">
                  {entry.institution} · {entry.year} · {entry.grade}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="skills">
          <h2 id="skills" className="font-mono text-[10px] tracking-[0.28em] text-[#7d7466]">
            SKILLS
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed">
            {technicalSkills.map((skill) => skill.name).join(" · ")}
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#3f3a33]">
            {softSkills.map((skill) => `${skill.name} (${skill.description})`).join(" · ")}
          </p>
        </section>

        <footer className="mt-12 border-t border-[#d8d0c2] pt-4 font-mono text-[10.5px] text-[#7d7466]">
          <p>
            Text version, so nothing can break.{" "}
            <Link className="underline underline-offset-4" href="/">
              Home
            </Link>{" "}
            ·{" "}
            <Link className="underline underline-offset-4" href="/desk">
              The room
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
