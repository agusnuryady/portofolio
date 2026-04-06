'use client';

import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    label: 'Frontend',
    icon: '⬡',
    color: '#e8613a',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'HTML & CSS / Tailwind', level: 95 },
      { name: 'Vue.js', level: 75 },
      { name: 'React Native', level: 90 },
    ],
  },
  {
    label: 'Backend',
    icon: '⬡',
    color: '#4a7c59',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'REST API Design', level: 90 },
      { name: 'MongoDB', level: 80 },
      { name: 'Nest.js', level: 75 },
      { name: 'PostgreSQL / MySQL', level: 75 },
    ],
  },
  {
    label: 'Tools & DevOps',
    icon: '⬡',
    color: '#c8b89a',
    skills: [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Docker', level: 72 },
      { name: 'AWS / GCP', level: 68 },
      { name: 'CI/CD Pipelines', level: 75 },
      { name: 'Figma', level: 80 },
    ],
  },
];

const techStack = [
  'React',
  'React Native',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Nest.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'Docker',
  'AWS',
  'Tailwind CSS',
  'Prisma',
  'Vercel',
  'Git',
  'Figma',
  'REST API',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 80);
            });
            // Animate skill bars
            entry.target.querySelectorAll('.skill-fill').forEach((el) => {
              const target = (el as HTMLElement).dataset.target || '0';
              (el as HTMLElement).style.width = target + '%';
            });
          }
        });
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(232,97,58,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <span className="font-mono text-xs text-ember tracking-widest uppercase">
            02 — Skills
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-ivory mt-3">
            My Toolkit
          </h2>
          <p className="text-slate mt-4 max-w-lg mx-auto">
            Technologies and tools I use to craft exceptional digital products
          </p>
        </div>

        {/* Skill categories */}
        <div ref={barsRef} className="grid md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((cat, ci) => (
            <div
              key={ci}
              className="glass rounded-2xl p-6 ember-border card-hover reveal"
              style={{ transitionDelay: `${ci * 100}ms` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-lg"
                  style={{ background: `${cat.color}15`, color: cat.color }}
                >
                  {cat.icon}
                </div>
                <h3 className="font-mono text-sm tracking-widest uppercase text-ivory">
                  {cat.label}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={si}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-slate">{skill.name}</span>
                      <span
                        className="font-mono text-xs"
                        style={{ color: cat.color }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="skill-fill h-full rounded-full transition-all duration-1000 ease-out"
                        data-target={skill.level}
                        style={{
                          width: '0%',
                          background: `linear-gradient(90deg, ${cat.color}99, ${cat.color})`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech bubble cloud */}
        <div className="reveal delay-300">
          <p className="font-mono text-xs text-slate tracking-widest uppercase text-center mb-6">
            Also working with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full text-sm font-mono text-slate border border-white/8 hover:border-ember/40 hover:text-ember transition-all duration-200 cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
