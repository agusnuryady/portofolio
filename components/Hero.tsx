'use client';

import { useEffect, useRef, useState } from 'react';

const roles = [
  'Founder',
  'Full Stack Engineer',
  'Mobil Apps Developer',
  'UI/UX Craftsman',
  'Building Scalable Products & Digital Solutions',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 97, 58, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById('about');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-mesh">
      {/* Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-10 w-64 h-64 rounded-full border border-ember/10 spin-slow pointer-events-none" />
      <div
        className="absolute top-1/4 right-10 w-48 h-48 rounded-full border border-ember/15 pointer-events-none"
        style={{ margin: '8px', top: 'calc(25% + 8px)', right: '2.5rem + 8px' }}
      />
      <div
        className="absolute bottom-1/3 left-10 w-32 h-32 rounded-full border border-clay/10 spin-slow pointer-events-none"
        style={{ animationDirection: 'reverse', animationDuration: '15s' }}
      />

      {/* Glow blobs */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(232,97,58,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(74,124,89,0.05) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 max-w-6xl mx-auto px-6 pt-24 text-center transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass ember-border mb-8 reveal visible">
          <span className="w-2 h-2 rounded-full bg-moss animate-pulse-slow" />
          <span className="font-mono text-xs tracking-widest text-clay uppercase">
            Available for hire
          </span>
        </div>

        {/* Main heading */}
        <div className="mb-6">
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-ivory mb-4">
            Rahmat Agus
          </h1>
          <h1
            className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95]"
            style={{
              color: 'transparent',
              WebkitTextStroke: '1px rgba(245,240,232,0.3)',
            }}
          >
            Nuryady
          </h1>
        </div>

        {/* Typewriter role */}
        <div className="h-12 flex items-center justify-center mb-8">
          <span className="font-mono text-lg sm:text-xl text-ember tracking-wide">
            {displayed}
            <span className="cursor-blink text-ember ml-0.5">|</span>
          </span>
        </div>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-slate text-base sm:text-lg leading-relaxed mb-12">
          Crafting seamless digital experiences with modern tech stack
          technologies. Passionate about clean code, intuitive interfaces, and
          scalable architecture.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => {
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group px-8 py-4 bg-ember text-ivory rounded-full font-mono text-sm tracking-widest uppercase hover:bg-ember-2 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{ '--ember-2': '#ff7c52' } as React.CSSProperties}
          >
            View Work
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform duration-200">
              →
            </span>
          </button>
          <a
            href="https://www.linkedin.com/in/rahmat-agus-nuryady-2a402410b/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-ivory/20 text-ivory rounded-full font-mono text-sm tracking-widest uppercase hover:border-ivory/60 hover:bg-white/5 transition-all duration-300"
          >
            LinkedIn Profile
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-lg mx-auto">
          {[
            { value: '5+', label: 'Years Exp.' },
            { value: '10+', label: 'Projects' },
            { value: '∞', label: 'Matcha Cups' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl sm:text-4xl text-ember mb-1">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-slate tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate hover:text-ember transition-colors duration-300 group"
      >
        <span className="font-mono text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-slate to-transparent group-hover:from-ember transition-colors duration-300 animate-pulse" />
      </button>
    </section>
  );
}
