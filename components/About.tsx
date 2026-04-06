'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 max-w-6xl mx-auto px-6"
    >
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Visual */}
        <div className="relative reveal">
          {/* Main card */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-ember/20 rounded-2xl" />

            <div className="relative glass rounded-2xl p-8 ember-border overflow-hidden">
              {/* Avatar placeholder */}
              <div className="w-full aspect-square max-w-xs mx-auto relative mb-6">
                <div
                  className="w-full h-full rounded-2xl bg-gradient-to-br from-ink-3 to-ink-2 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(135deg, #1c1c2a 0%, #12121a 100%)',
                  }}
                >
                  <Image
                    src={'profil_pic.jpg'}
                    alt="Rahmat Agus Nuryady"
                    fill
                    // sizes="500"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  {/* Geometric avatar
                  <div className="relative">
                    <div className="w-28 h-28 rounded-full border-4 border-ember/30 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border-2 border-clay/40 flex items-center justify-center">
                        <span className="font-display text-5xl text-ember/80">R</span>
                      </div>
                    </div>
                    Orbit dots
                    {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-ember/40"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `rotate(${deg}deg) translateX(56px) translateY(-50%)`,
                        }}
                      />
                    ))}
                  </div> */}
                </div>
                {/* Status badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full glass border border-moss/30">
                  <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
                  <span className="font-mono text-xs text-moss whitespace-nowrap">
                    Open to opportunities
                  </span>
                </div>
              </div>

              {/* Quick info */}
              <div className="space-y-3 mt-4">
                {[
                  { icon: '📍', text: 'Bogor, Indonesia' },
                  { icon: '💼', text: 'Founder at Birokan Indonesia' },
                  { icon: '🎓', text: 'Business Management Graduate' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate">
                    <span className="text-base">{item.icon}</span>
                    <span className="font-body text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="space-y-8">
          <div className="reveal">
            <span className="font-mono text-xs text-ember tracking-widest uppercase">
              01 — About
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-ivory mt-3 leading-tight">
              Crafting the software,
              <br />
              <span className="text-ember italic">one pixel</span> at a time
            </h2>
          </div>

          <div className="space-y-4 reveal delay-100">
            <p className="text-slate leading-relaxed">
              Hi! I&apos;m Rahmat — a Senior Full Stack Engineer with a strong
              focus on front-end excellence. I specialize in building modern,
              performant web applications that users love to interact with.
            </p>
            <p className="text-slate leading-relaxed">
              With hands-on experience across the full stack, I bring ideas to
              life using React, React Native, Next.js, Node.js, and cloud
              infrastructure. I care deeply about developer experience, clean
              architecture, and shipping products that make a real impact.
            </p>
            <p className="text-slate leading-relaxed">
              When I&apos;m not coding, I&apos;m exploring the latest software
              technologies, build software product, and help digitalizing
              Indonesia.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-2 gap-4 reveal delay-200">
            {[
              { title: 'Clean Code', desc: 'Readable, maintainable, scalable' },
              {
                title: 'Performance',
                desc: 'Fast by default, optimized always',
              },
              {
                title: 'User Focus',
                desc: 'Intuitive experiences that delight',
              },
              { title: 'Continuous Growth', desc: 'Learning never stops' },
            ].map((v, i) => (
              <div key={i} className="glass rounded-xl p-4 ember-border group">
                <div className="font-mono text-xs text-ember mb-1 group-hover:translate-x-1 transition-transform duration-200">
                  {v.title}
                </div>
                <div className="text-xs text-slate">{v.desc}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-4 reveal delay-300">
            <a
              href="https://www.linkedin.com/in/rahmat-agus-nuryady-2a402410b/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-ember text-ivory rounded-full font-mono text-xs tracking-widest uppercase hover:opacity-90 transition-opacity"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <button
              onClick={() =>
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-6 py-3 border border-ivory/20 text-ivory rounded-full font-mono text-xs tracking-widest uppercase hover:border-ivory/50 transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
