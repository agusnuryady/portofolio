'use client';

import { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate send
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const contacts = [
    {
      label: 'LinkedIn',
      value: 'Rahmat Agus Nuryady',
      href: 'https://www.linkedin.com/in/rahmat-agus-nuryady-2a402410b/',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: 'Email',
      value: 'agusxlciti@gmail.com',
      href: 'mailto:agusxlciti@gmail.com',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M2 7l10 7 10-7" />
        </svg>
      ),
    },
    {
      label: 'GitHub',
      value: '@agusnuryady',
      href: 'https://github.com/agusnuryady',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(232,97,58,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="font-mono text-xs text-ember tracking-widest uppercase">
            05 — Contact
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ivory mt-3">
            Let&apos;s Build Something
            <br />
            <span className="text-ember italic">Together</span>
          </h2>
          <p className="text-slate mt-6 max-w-lg mx-auto">
            I&apos;m currently open to new opportunities. Whether you have a
            project in mind, want to collaborate, or just say hello — my inbox
            is always open.
          </p>
        </div>

        <div className="grid gap-12 items-start">
          {/* Form */}
          {/* <div className="glass rounded-2xl p-8 ember-border reveal">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-moss/20 flex items-center justify-center mb-4">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#4a7c59"
                    strokeWidth="2"
                  >
                    <path
                      d="M20 6L9 17l-5-5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-ivory mb-2">
                  Message Sent!
                </h3>
                <p className="text-slate text-sm">
                  I&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  Name
                  <div className="relative">
                    <label
                      className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                        focused === 'name' || formState.name
                          ? '-top-2.5 text-xs text-ember bg-ink px-2 rounded font-mono tracking-widest uppercase'
                          : 'top-3.5 text-sm text-slate'
                      }`}
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      required
                      className="w-full px-4 py-3.5 bg-white/3 border border-white/10 rounded-xl text-ivory text-sm outline-none focus:border-ember/50 transition-all duration-300"
                    />
                  </div>
                  Email
                  <div className="relative">
                    <label
                      className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                        focused === 'email' || formState.email
                          ? '-top-2.5 text-xs text-ember bg-ink px-2 rounded font-mono tracking-widest uppercase'
                          : 'top-3.5 text-sm text-slate'
                      }`}
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      required
                      className="w-full px-4 py-3.5 bg-white/3 border border-white/10 rounded-xl text-ivory text-sm outline-none focus:border-ember/50 transition-all duration-300"
                    />
                  </div>
                </div>
                Message
                <div className="relative">
                  <label
                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                      focused === 'message' || formState.message
                        ? '-top-2.5 text-xs text-ember bg-ink px-2 rounded font-mono tracking-widest uppercase'
                        : 'top-3.5 text-sm text-slate'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    required
                    rows={5}
                    className="w-full px-4 py-3.5 bg-white/3 border border-white/10 rounded-xl text-ivory text-sm outline-none focus:border-ember/50 transition-all duration-300 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 bg-ember text-ivory rounded-xl font-mono text-sm tracking-widest uppercase hover:opacity-90 disabled:opacity-60 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <span>→</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div> */}

          {/* Contact info */}
          <div className="grid grid-cols-1 md:grid-cols-2 space-y-6 space-x-0 md:space-x-6 md:space-y-0 reveal delay-100">
            <div className="glass rounded-2xl p-6 ember-border">
              <h3 className="font-mono text-xs text-slate uppercase tracking-widest mb-5">
                Reach me directly
              </h3>
              <div className="space-y-4">
                {contacts.map((c, i) => (
                  <a
                    key={i}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      c.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-ember/10 flex items-center justify-center text-ember group-hover:bg-ember group-hover:text-ivory transition-all duration-300 shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate uppercase tracking-widest">
                        {c.label}
                      </div>
                      <div className="text-sm text-ivory group-hover:text-ember transition-colors duration-200 mt-0.5">
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass rounded-2xl p-6 ember-border">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-moss animate-pulse" />
                <span className="font-mono text-xs text-moss uppercase tracking-widest">
                  Available Now
                </span>
              </div>
              <p className="text-sm text-slate leading-relaxed">
                Currently open to full-time, freelance, and contract
                opportunities. Based in Bogor, Indonesia. Remote-friendly.
              </p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="font-mono text-xs text-slate/60">
                  Response time
                </div>
                <div className="font-mono text-sm text-ivory mt-1">
                  Usually within 24 hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
