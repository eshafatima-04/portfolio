import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface Tool {
  name: string;
  category: string;
  color: string;
  icon: ReactNode;
}

export default function ToolSlider() {
  const tools: Tool[] = [
    {
      name: 'Figma',
      category: 'UI/UX & Prototyping',
      color: 'hover:border-orange-500/30 hover:shadow-orange-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 0C13.75 0 9.5 4.25 9.5 9.5C9.5 14.75 13.75 19 19 19H28.5V9.5C28.5 4.25 24.25 0 19 0Z" fill="#F24E1E"/>
          <path d="M9.5 28.5C9.5 23.25 13.75 19 19 19C24.25 19 28.5 23.25 28.5 28.5C28.5 33.75 24.25 38 19 38C13.75 38 9.5 33.75 9.5 28.5Z" fill="#A259FF"/>
          <path d="M9.5 47.5C9.5 42.25 13.75 38 19 38V47.5C19 52.75 14.75 57 9.5 57C4.25 57 0 52.75 0 47.5C0 42.25 4.25 38 9.5 38Z" fill="#0ACF83"/>
          <path d="M0 28.5C0 23.25 4.25 19 9.5 19H19V38H9.5C4.25 38 0 33.75 0 28.5Z" fill="#1ABCFE"/>
          <path d="M0 9.5C0 4.25 4.25 0 9.5 0H19V19H9.5C4.25 19 0 14.75 0 9.5Z" fill="#FF7262"/>
        </svg>
      )
    },
    {
      name: 'Adobe CC',
      category: 'Visual & Vector assets',
      color: 'hover:border-red-500/30 hover:shadow-red-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="8" fill="#FF0000"/>
          <path d="M16 6L25 25H20.5L18.5 20H13.5L11.5 25H7L16 6ZM16 11.5L14.5 16H17.5L16 11.5Z" fill="white"/>
        </svg>
      )
    },
    {
      name: 'Sketch',
      category: 'Vector Specs & UI',
      color: 'hover:border-amber-500/30 hover:shadow-amber-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M256 32L32 192L256 480L480 192L256 32Z" fill="#FDB300"/>
          <path d="M256 32L144 192H368L256 32Z" fill="#EA6C00"/>
          <path d="M256 480L368 192H144L256 480Z" fill="#FDAD00"/>
          <path d="M32 192L144 192L256 32L32 192Z" fill="#FDD231"/>
          <path d="M480 192L368 192L256 32L480 192Z" fill="#F79400"/>
          <path d="M32 192L144 192L256 480L32 192Z" fill="#FD9000"/>
          <path d="M480 192L368 192L256 480L480 192Z" fill="#E05C00"/>
        </svg>
      )
    },
    {
      name: 'Miro',
      category: 'User Flows & Mapping',
      color: 'hover:border-yellow-500/30 hover:shadow-yellow-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" rx="20" fill="#FFD02F" />
          <path d="M25 45C25 36.7157 31.7157 30 40 30C48.2843 30 55 36.7157 55 45V70H45V45C45 42.2386 42.7614 40 40 40C37.2386 40 35 42.2386 35 45V70H25V45Z" fill="#050038" />
          <circle cx="65" cy="40" r="10" fill="#050038" />
          <rect x="55" y="55" width="20" height="15" rx="5" fill="#050038" />
        </svg>
      )
    },
    {
      name: 'Notion',
      category: 'Design Docs & Wiki',
      color: 'hover:border-neutral-500/30 hover:shadow-neutral-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="512" height="512" rx="112" fill="white" stroke="#000000" strokeWidth="16" />
          <path d="M112 112H400V400H112V112Z" fill="white" />
          <path d="M136 128H158L316 342V150H286V128H376V150H354V384H322L162 168V362H192V384H112V362H136V128Z" fill="#000000" />
          <path d="M142 122H118V146H142V122Z" fill="#000000" />
        </svg>
      )
    },
    {
      name: 'Framer',
      category: 'Interactive Prototype',
      color: 'hover:border-sky-500/30 hover:shadow-sky-500/5',
      icon: (
        <svg className="w-8 h-8 text-black dark:text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 2h14v6H12L5 2zm0 6h7l7 7H5V8zm7 7h7v7l-7-7z" />
        </svg>
      )
    },
    {
      name: 'Jira',
      category: 'Sprint & Backlog specs',
      color: 'hover:border-blue-500/30 hover:shadow-blue-500/5',
      icon: (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.222 13.74L6.852 19.11a1.233 1.233 0 0 1-1.744 0L1.442 15.444c-.482-.482-.482-1.263 0-1.745l8.13-8.13c.481-.482 1.262-.482 1.744 0l.906.906c.482.482.482 1.263 0 1.744l-5.452 5.452h5.452c.681 0 1.233.551 1.233 1.233V13.74z" fill="#0052CC"/>
          <path d="M22.558 13.74l-5.37-5.37c-.482-.482-.482-1.263 0-1.745L20.852 3c.482-.482 1.263-.482 1.744 0l1.404 1.404c.482.482.482 1.263 0 1.744l-5.452 5.452h5.452c.681 0 1.233.552 1.233 1.233V13.74z" fill="#2684FF"/>
        </svg>
      )
    }
  ];

  // Tripled to ensure smooth infinite marquee across wider screen sizes
  const duplicatedTools = [...tools, ...tools, ...tools];

  return (
    <section id="toolkit" className="py-14 bg-neutral-50 dark:bg-neutral-950/20 overflow-hidden border-y border-neutral-100 dark:border-neutral-900">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center md:text-left">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
          My Workspace
        </span>
        <h3 className="font-display font-bold text-2xl text-neutral-900 dark:text-white mt-3">
          Tools I Design With
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1 max-w-xl">
          I leverage industry-standard collaborative platforms to ensure visual fidelity, comprehensive specs, and robust prototypes.
        </p>
      </div>

      {/* Marquee Wrapper with fading sides gradient mask */}
      <div className="relative w-full overflow-hidden select-none">
        {/* Soft edge shaders */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-neutral-50 to-transparent dark:from-neutral-950 z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-neutral-50 to-transparent dark:from-neutral-950 z-10 pointer-events-none" />

        {/* Scrolling flex track */}
        <div className="flex w-max py-2">
          <div className="flex space-x-6 animate-infinite-scroll hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
            {duplicatedTools.map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                className={`flex items-center space-x-4 bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800/80 p-4 rounded-2xl w-64 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.05)] transition-all duration-300 transform hover:-translate-y-1 ${tool.color}`}
              >
                <div className="shrink-0 flex items-center justify-center p-1 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl w-12 h-12">
                  {tool.icon}
                </div>
                <div className="text-left">
                  <h4 className="font-display font-bold text-sm text-neutral-800 dark:text-neutral-100">
                    {tool.name}
                  </h4>
                  <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono tracking-wider block uppercase mt-0.5">
                    {tool.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
