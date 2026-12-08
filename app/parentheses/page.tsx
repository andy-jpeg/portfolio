"use client";

// Client component because EXPERIENCE/PROJECTS live in "use client" modules;
// a server component would only get client references, not the arrays.
import { useEffect } from "react";

import { EXPERIENCE } from "@/components/home/ExperienceTimeline";
import { PROJECTS } from "@/components/home/ProjectsTimeline";

const GOLD = "#FDC100";
const FONT = 'Optima, Candara, "Segoe UI", sans-serif';
// Page scale: root font size as a % of page width (1.1 = ~14px at 1280px wide). Lower = smaller text.
const ROOT_VW = 1.0;

// This theme's own project descriptions, keyed by project title. Edit freely:
// the home page keeps its own text. A project missing here falls back to
// the home description with emojis stripped.
const DESCRIPTIONS: Record<string, string> = {
  Stagehand: "playtest deployment platform",
  Libre3D: "open-source 3d web engine",
  "Studio Stack": "equipment reservation system",
  "Shello, World!": "upcoming godot 3d platformer",
  "Streaks Across the Canvas": "multiplayer roblox drawing game",
};

// "Oct 2026 – Present" -> start month, start year, end label.
function splitDate(date: string) {
  const [start, end = ""] = date.split(" – ");
  const [month, year] = start.split(" ");
  return { month, year, end };
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-bold" style={{ color: GOLD }}>
      {children}
    </h2>
  );
}

// Big pale curly braces, pinned bottom-right like the original's headphones mark.
function BracketsMark() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed right-4 bottom-6 text-[12rem] leading-none text-[#f7f7f7] select-none sm:right-8 sm:bottom-12 sm:text-[18rem]"
      style={{ fontFamily: '"JetBrains Mono", monospace' }}
    >
      {/* Negative margin on the closing brace (not letter-spacing) so the right brace keeps its place. */}
      {"{"}
      <span className="-ml-[0.1em]">{"}"}</span>
    </span>
  );
}

export default function ParenthesesPage() {
  // Safari's Cmd +/- zoom doesn't update vw units but does update clientWidth
  // and fire resize, so size the root from clientWidth (what underscores.plus does).
  // The <style> rule below is the same size in CSS, for the first paint before this runs.
  useEffect(() => {
    const html = document.documentElement;
    const fit = () => {
      const width = html.clientWidth;
      html.style.fontSize = width >= 768 ? `${(width * ROOT_VW) / 100}px` : "";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      window.removeEventListener("resize", fit);
      html.style.fontSize = "";
    };
  }, []);

  return (
    <main
      className="relative min-h-screen bg-white px-6 py-10 text-[0.8125rem] leading-[1.3] text-black sm:px-10"
      style={{ fontFamily: FONT }}
      aria-label="Parentheses theme"
    >
      {/* Like underscores.plus: root size follows the window width, and everything here is in rem,
          so browser zoom doesn't resize the page. Scale is ROOT_VW. Phones keep normal sizing.
          Unmounts with the page, so other themes are unaffected. */}
      <style>
        {`@media (min-width: 768px) { html { font-size: ${ROOT_VW}vw; } }`}
      </style>
      <BracketsMark />

      <div className="relative flex max-w-2xl flex-col gap-5">
        <p className="font-bold">andy</p>

        <section className="flex flex-col gap-1">
          <Heading>Mainline</Heading>
          <p>
            aspiring software engineer pursuing interests in game design,
            distributed systems, &amp; product
          </p>
        </section>

        <section className="flex flex-col gap-1">
          <Heading>Product</Heading>
          <ul className="flex flex-col gap-1">
            {PROJECTS.map((project) => (
              <li
                key={project.title}
                className="grid grid-cols-[10rem_1fr] gap-x-4"
              >
                {project.link ? (
                  <a
                    href={project.link}
                    target={project.link.startsWith("/") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                ) : (
                  <span>{project.title}</span>
                )}
                <span>
                  {DESCRIPTIONS[project.title] ??
                    project.description.replace(
                      /\s*[\p{Extended_Pictographic}\uFE0F]+/gu,
                      "",
                    )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-1">
          <Heading>Experience</Heading>

          <table className="w-full border-collapse text-left">
            <thead className="sr-only">
              <tr>
                <th>Year</th>
                <th>Month</th>
                <th>Role</th>
                <th>Organization</th>
                <th>Until</th>
              </tr>
            </thead>
            <tbody>
              {EXPERIENCE.map((entry, index) => {
                const { month, year, end } = splitDate(entry.date);
                const newYear =
                  index === 0 ||
                  splitDate(EXPERIENCE[index - 1].date).year !== year;
                const pad = newYear && index > 0 ? "pt-5" : "pt-1";
                return (
                  <tr
                    key={`${entry.company}-${entry.title}`}
                    className="align-top"
                  >
                    {/* Year only on the first row of a group, like the month column in a tour list. */}
                    <td className={`w-14 pr-4 ${pad}`}>
                      {newYear ? year : ""}
                    </td>
                    <td className={`w-12 pr-4 ${pad}`}>{month}</td>
                    <td className={`pr-4 ${pad}`}>{entry.title}</td>
                    <td className={`pr-4 ${pad}`}>
                      {entry.company.replace(" | Student Org", "")}
                    </td>
                    <td
                      className={`whitespace-nowrap ${pad}`}
                      style={{ color: GOLD }}
                    >
                      {end}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
