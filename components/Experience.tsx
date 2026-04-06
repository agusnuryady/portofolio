'use client';

import { useEffect, useRef, useState } from 'react';

const experiences = [
  {
    company: 'Birokan Indonesia',
    role: 'Founder',
    period: '2026 — Present',
    type: 'Full-time',
    location: 'Remote',
    color: '#3b86d0',
    description:
      'Birokan is a legal-tech service platform focused on simplifying document processing in Indonesia, including vehicle registration, legalization, and administrative services. \nAs the founder, I built the business from 0 to 1, covering product development, operations, legality, and marketing.',
    highlights: [
      'Designed and developed end-to-end platform (frontend, backend, and database)',
      'Built internal system for order tracking and customer management',
      'Established SOPs to standardize document processing workflows',
      'Managed business legality and compliance requirements',
      'Executed digital marketing strategy across social media platforms',
      'Created content to drive awareness, engagement, and lead generation',
    ],
    tech: ['React', 'Next.js', 'Nest.js', 'PostgreSQL', 'Typescript'],
  },
  {
    company: 'Grof',
    role: 'Full Stack Engineer',
    period: '2022 — Present',
    type: 'Full-time',
    location: 'Remote',
    color: '#e8613a',
    description:
      'Building scalable fintech products serving Southeast Asian markets. Leading frontend architecture decisions, implementing design systems, and driving performance optimizations across the platform.',
    highlights: [
      'Developed and maintained 4 production platforms (Web App, Mobile App, Backend, DevOps systems)',
      'Delivered end-to-end features across frontend, backend, and mobile applications',
      'Improved system performance and stability through code optimization and monitoring',
      'Collaborated with cross-functional teams to deliver scalable product features',
    ],
    tech: [
      'React',
      'Next.js',
      'React Native',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
  {
    company: 'TaniHub',
    role: 'Frontend Engineer',
    period: '3 mos',
    type: 'Contract',
    location: 'Remote / Jakarta',
    color: '#55af70',
    description:
      'Delivered high-quality web applications for clients ranging from startups to established enterprises. Specialized in React-based SPAs and performant marketing websites.',
    highlights: [
      'Developed and maintained frontend features using modern JavaScript frameworks for Agriculture Marketplace',
      'Improved UI responsiveness and user experience',
    ],
    tech: ['React', 'Vue.js', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    company: 'Ruparupa.com',
    role: 'Mobile Application Developer',
    period: '2021 — 2022',
    type: 'Full-time',
    location: 'Jakarta, Indonesia',
    color: '#f3821e',
    description:
      'Began professional career building mobile app interfaces for an early-stage startup. Contributed to product development from concept to launch, gaining holistic product experience.',
    highlights: [
      'Developed mobile applications for e-commerce platform using React Native',
      'Implemented new features and improved application performance',
    ],
    tech: ['React Native', 'JavaScript', 'SCSS', 'Redux', 'Firebase'],
  },
  {
    company: 'Telkom Indonesia',
    role: 'Mobile Application Developer',
    period: '2019 — 2021',
    type: 'Full-time',
    location: 'Jakarta, Indonesia',
    color: '#f31e1e',
    description:
      'Began professional career building mobile app interfaces for an early-stage startup. Contributed to product development from concept to launch, gaining holistic product experience.',
    highlights: [
      'Built and maintained mobile applications for enterprise solutions using React Native Frameworks',
      'Collaborated with backend and product teams to deliver features',
    ],
    tech: ['React Native', 'JavaScript', 'SCSS', 'Redux', 'Firebase'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const exp = experiences[active];

  return (
    <section id="experience" ref={sectionRef} className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 0% 50%, rgba(74,124,89,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 reveal">
          <span className="font-mono text-xs text-ember tracking-widest uppercase">
            03 — Experience
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-ivory mt-3">
            Where I&apos;ve Worked
          </h2>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Company tabs */}
          <div className="space-y-2 reveal">
            {experiences.map((e, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-full text-left px-5 py-4 rounded-xl transition-all duration-300 group ${
                  active === i
                    ? 'glass border border-ember/30'
                    : 'hover:bg-white/3 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      background:
                        active === i ? e.color : 'rgba(136,146,164,0.4)',
                    }}
                  />
                  <div>
                    <div
                      className={`font-mono text-sm transition-colors duration-200 ${active === i ? 'text-ivory' : 'text-slate group-hover:text-ivory'}`}
                    >
                      {e.company}
                    </div>
                    <div className="font-mono text-xs text-slate/60 mt-0.5">
                      {e.period}
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {/* Timeline decoration */}
            <div className="mt-8 px-5">
              <div className="h-px bg-gradient-to-r from-ember/20 to-transparent" />
              <p className="font-mono text-xs text-slate/50 mt-4">
                {new Date().getFullYear() - 2019}+ years of experience
              </p>
            </div>
          </div>

          {/* Experience detail */}
          <div key={active} className="glass rounded-2xl p-8 ember-border">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-ivory">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-3 mt-2">
                  <span
                    className="font-mono text-sm"
                    style={{ color: exp.color }}
                  >
                    @ {exp.company}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate/40" />
                  <span className="font-mono text-xs text-slate">
                    {exp.period}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono border border-white/10 text-slate">
                  {exp.type}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono border border-white/10 text-slate">
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate leading-relaxed mb-6">{exp.description}</p>

            {/* Highlights */}
            <div className="space-y-3 mb-6">
              {exp.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span style={{ color: exp.color }} className="mt-1 shrink-0">
                    ▸
                  </span>
                  <span className="text-sm text-slate/80">{h}</span>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
              {exp.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-xs font-mono"
                  style={{ background: `${exp.color}15`, color: exp.color }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
