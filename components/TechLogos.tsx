"use client";

import RevealSection from "./RevealSection";
import {
  siAngular,
  siDjango,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siNodedotjs,
  siReact,
  siNextdotjs,
  siPython,
  siStreamlit,
  siSupabase,
  siVercel,
  siVuedotjs,
  siWordpress,
  siCss,
} from "simple-icons";

interface TechLogo {
  name: string;
  icon: {
    path: string;
    hex: string;
  };
}

const techLogos: TechLogo[] = [
  { name: "Laravel", icon: { path: siLaravel.path, hex: siLaravel.hex } },
  { name: "HTML", icon: { path: siHtml5.path, hex: siHtml5.hex } },
  { name: "CSS", icon: { path: siCss.path, hex: siCss.hex } },
  {
    name: "JavaScript",
    icon: { path: siJavascript.path, hex: siJavascript.hex },
  },
  { name: "Python", icon: { path: siPython.path, hex: siPython.hex } },
  { name: "WordPress", icon: { path: siWordpress.path, hex: siWordpress.hex } },
  { name: "Django", icon: { path: siDjango.path, hex: siDjango.hex } },
  { name: "Node.js", icon: { path: siNodedotjs.path, hex: siNodedotjs.hex } },
  { name: "React", icon: { path: siReact.path, hex: siReact.hex } },
  { name: "Next.js", icon: { path: siNextdotjs.path, hex: siNextdotjs.hex } },
  { name: "Angular", icon: { path: siAngular.path, hex: siAngular.hex } },
  { name: "Vue.js", icon: { path: siVuedotjs.path, hex: siVuedotjs.hex } },
  { name: "Git", icon: { path: siGit.path, hex: siGit.hex } },
  { name: "GitHub", icon: { path: siGithub.path, hex: siGithub.hex } },
  { name: "Supabase", icon: { path: siSupabase.path, hex: siSupabase.hex } },
  { name: "Streamlit", icon: { path: siStreamlit.path, hex: siStreamlit.hex } },
  { name: "Vercel", icon: { path: siVercel.path, hex: siVercel.hex } },
];

export default function TechLogos() {
  return (
    <RevealSection delay={0.3}>
      <div className="mt-16 pt-12 border-t border-border">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {techLogos.map((tech, i) => (
            <div
              key={tech.name}
              className="group relative flex flex-col items-center gap-3"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Logo */}
              <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl border border-border bg-bg-card group-hover:border-border-hover transition-all duration-500 glow p-2.5 bg-white/90">
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  className="w-full h-full transition-all duration-300 group-hover:scale-110"
                  style={{ fill: `#${tech.icon.hex}` }}
                >
                  <title>{tech.name}</title>
                  <path d={tech.icon.path} />
                </svg>
              </div>

              {/* Tooltip */}
              <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-xs text-text-dim whitespace-nowrap pointer-events-none">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
