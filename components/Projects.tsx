'use client';

import { useEffect, useRef, useState } from 'react';

const projects = [
  {
    id: '01',
    title: 'Birokan.id',
    category: 'Professional Services · Web App',
    description:
      'Birokan is a legal-tech service platform focused on simplifying document processing in Indonesia, including vehicle registration, legalization, and administrative services.',
    highlights: ['SEO Optimizing', '99.9% uptime', 'Multi-payment'],
    tech: ['Next.js', 'TypeScript', 'Nest.js', 'PostgreSQL', 'Redis', 'Docker'],
    color: '#3a74e8',
    gradient: 'from-ember/20 to-transparent',
    link: 'https://birokan.id',
    github: '',
  },
  {
    id: '02',
    title: 'Grof App',
    category: 'Financial Services · Full Stack',
    description:
      'specialise in guiding SMEs like yours through stages of growth, particularly those facing challenges in finance and compliance. Our mission is to empower your business with Customised Digital Solutions that address the core pillars of your needs—the 4Cs: Compliance, Cash Flow, Convenience, and Control.',
    highlights: [
      'Face detection',
      'Risk Assessment',
      'OCR invoices',
      'Mobile-first',
    ],
    tech: [
      'React',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'AWS',
    ],
    color: '#ec7a29',
    gradient: 'from-moss/20 to-transparent',
    link: 'https://grof.co',
    github: '',
  },
  {
    id: '03',
    title: 'Ruparupa.com',
    category: 'E-Commerce · Mobile App',
    description:
      'Ruparupa is the official e-commerce platform for Informa, Informa Electronic, Toys Kingdom, Selma, Pet Kingdom, Kawan Lama Sejahtera, and Krisbow Indonesia. Since its inception, the company has become one of Indonesia leading online shopping platforms, combining online and traditional shopping experiences. This feature is called STOPS.',
    highlights: ['50+ components', '3D Model', 'Barcode Scan'],
    tech: [
      'React',
      'React Native',
      'TypeScript',
      'Storybook',
      'Jest',
      'Rollup',
    ],
    color: '#c8b89a',
    gradient: 'from-clay/20 to-transparent',
    link: 'https://www.ruparupa.com/',
    github: '',
  },
  {
    id: '04',
    title: 'Storemode',
    category: 'Shopping · Mobile App',
    description:
      'StoreMode by Ruparupa A special application for Kawan Lama Retail Group store personnel to be able to make orders and purchases for their customers, in order to improve Kawan Lama Retail Group store services.',
    highlights: ['50+ components', '3D Model', 'Barcode Scan'],
    tech: [
      'React',
      'React Native',
      'TypeScript',
      'Storybook',
      'Jest',
      'Rollup',
    ],
    color: '#c8b89a',
    gradient: 'from-clay/20 to-transparent',
    link: 'https://play.google.com/store/apps/details?id=com.ruparupa.storemode.android&hl=id',
    github: '',
  },
  {
    id: '05',
    title: 'Moladin',
    category: 'Auto-Commerce · Web App',
    description:
      'Moladin is a mobility financial services platform in Indonesia that provides end-to-end financing solutions for all players in the automotive and MSME ecosystems. Through PT Moladin Finance Indonesia (MOFI), a finance company licensed and supervised by the Financial Services Authority (OJK), we offer vehicle and property-backed financing to support used car dealers, consumers, and MSMEs in gaining better access to financing.',
    highlights: ['50+ components', 'Search Recommendation', 'Multi Payment'],
    tech: [
      'React',
      'React Native',
      'TypeScript',
      'Storybook',
      'Jest',
      'Rollup',
    ],
    color: '#355bf2',
    gradient: 'from-clay/20 to-transparent',
    link: 'https://moladin.com/',
    github: '',
  },
  {
    id: '06',
    title: 'Darisini',
    category: 'Community · Web App',
    description:
      'Darisini is a non-profit oriented digital platform with the main mission of growing a collaborative ecosystem among us, developed by us, for us.',
    highlights: ['50+ components', 'Ticketing', 'Payment'],
    tech: ['React', 'TypeScript', 'Storybook', 'Jest', 'Rollup'],
    color: '#696e80',
    gradient: 'from-clay/20 to-transparent',
    link: 'https://www.darisini.com/',
    github: '',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 100% 50%, rgba(232,97,58,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16 reveal">
          <div>
            <span className="font-mono text-xs text-ember tracking-widest uppercase">
              04 — Projects
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-ivory mt-3">
              Selected Work
            </h2>
          </div>
          <a
            href="https://github.com/agusnuryady"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono text-sm text-slate hover:text-ember transition-colors duration-200 hover-underline"
          >
            View all on GitHub
            <span>→</span>
          </a>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group relative glass rounded-2xl overflow-hidden card-hover ember-border reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Top accent bar */}
              <div
                className="h-px w-full transition-all duration-500"
                style={{
                  background:
                    hovered === i
                      ? `linear-gradient(90deg, ${project.color}, transparent)`
                      : 'rgba(255,255,255,0.05)',
                }}
              />

              <div className="p-6">
                {/* Project number & category */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-slate/50">
                    {project.id}
                  </span>
                  <span
                    className="font-mono text-xs px-2 py-1 rounded"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                    }}
                  >
                    {project.category.split(' · ')[1]}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl text-ivory mb-2 group-hover:text-ember transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-slate/60 mb-3">
                  {project.category}
                </p>

                {/* Description */}
                <p className="text-sm text-slate leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.highlights.map((h, hi) => (
                    <span
                      key={hi}
                      className="text-xs text-slate/70 flex items-center gap-1"
                    >
                      <span style={{ color: project.color }}>✓</span> {h}
                    </span>
                  ))}
                </div>

                {/* Tech */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 4).map((t, ti) => (
                    <span
                      key={ti}
                      className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate/70"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate/40">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                  {project.link! && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-xs text-slate hover:text-ember transition-colors duration-200"
                    >
                      <span>↗</span> Live Demo
                    </a>
                  )}
                  {project.github! && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-xs text-slate hover:text-ivory transition-colors duration-200"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                      Source
                    </a>
                  )}
                </div>
              </div>

              {/* Hover gradient overlay */}
              <div
                className={`absolute inset-0 pointer-events-none transition-opacity duration-500 bg-gradient-to-br ${project.gradient}`}
                style={{ opacity: hovered === i ? 0.5 : 0 }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
