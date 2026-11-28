import { skillCategories } from "../data/skills";
import type { Skill } from "../data/skills";
import { useState } from "react";
import Reveal from "./Reveal";
import { useInteractivePointer } from "../hooks/useInteractivePointer";

const logoMap: Record<string, string> = {
  PHP: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  Java: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  Dart: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg",
  "C / C++": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  HTML5: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  SQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  Laravel: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
  Flutter: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  Vite: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  Postman: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  Figma: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  "Draw.io": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Diagrams.net_Logo.svg",
  Blender: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg",
  Canva: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg",
  Railway: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/railway/railway-original.svg",
};

function SkillCard({ skill }: { skill: Skill }) {
  const interactivePointer = useInteractivePointer();
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });

  return (
    <div
      className="group relative flex min-w-[150px] shrink-0 cursor-default items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-[#070913] px-4 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/10 hover:shadow-[0_4px_20px_rgba(59,130,246,0.15)]"
      onMouseMove={(event) => {
        if (!interactivePointer) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        setSpotlight({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      }}
    >
      {interactivePointer && <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(130px circle at ${spotlight.x}px ${spotlight.y}px, rgba(59,130,246,0.2), transparent 68%)` }} />}
      {logoMap[skill.name] ? <img src={logoMap[skill.name]} alt={skill.name} className={`relative z-10 h-6 w-6 shrink-0 object-contain ${skill.name === "GitHub" ? "invert" : ""}`} loading="lazy" decoding="async" /> : <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-400/30 bg-blue-500/15 font-mono text-[11px] font-semibold text-blue-300">{skill.name.charAt(0)}</div>}
      <div className="relative z-10 min-w-0"><span className="block truncate font-sans text-xs font-medium text-slate-200 group-hover:text-white">{skill.name}</span></div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28 border-t border-white/10 pt-16">
      <Reveal delay={0.16}>
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-blue-400">Kompetensi &amp; Perangkat</p>
            <h2 className="m-0 text-3xl font-medium tracking-tight text-white sm:text-4xl">Keahlian</h2>
          </div>
        </div>
      </Reveal>

      <div className="space-y-8">
        {skillCategories.map((category, categoryIndex) => {
          const doubled = [...category.skills, ...category.skills];
          const reverse = categoryIndex % 2 === 1;
          return (
            <Reveal key={category.category} delay={0.08 + categoryIndex * 0.08}>
              <div className="skills-marquee-group py-5">
                <div className="mb-4 flex items-center px-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-blue-400">{category.icon}</span>
                    <h3 className="m-0 font-sans text-base font-medium text-white">{category.category}</h3>
                  </div>
                </div>
                <div className="skills-marquee-mask">
                  <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
                    {doubled.map((skill, skillIndex) => <SkillCard key={`${skill.name}-${skillIndex}`} skill={skill} />)}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
