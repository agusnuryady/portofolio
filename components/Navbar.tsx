'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4 glass border-b border-white/5'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-lg bg-ember flex items-center justify-center text-ivory font-display text-sm font-bold group-hover:scale-110 transition-transform duration-300">
              R
            </div>
            <span className="font-mono text-sm text-clay tracking-wider hidden sm:block">
              rahmat.dev
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-mono text-xs tracking-widest uppercase transition-colors duration-200 hover-underline ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-ember'
                    : 'text-slate hover:text-ivory'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://www.linkedin.com/in/rahmat-agus-nuryady-2a402410b/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-5 py-2 border border-ember/50 text-ember hover:bg-ember hover:text-ivory rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-300"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden flex flex-col gap-1.5 group"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-px bg-ivory transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-4 h-px bg-ember transition-all duration-300 ${menuOpen ? 'opacity-0 w-0' : ''}`} />
            <span className={`w-6 h-px bg-ivory transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 transition-all duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'rgba(10,10,15,0.97)', backdropFilter: 'blur(20px)' }}
      >
        {navLinks.map((link, i) => (
          <button
            key={link.href}
            onClick={() => handleNavClick(link.href)}
            className={`font-display text-4xl transition-all duration-300 ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            } ${activeSection === link.href.replace('#', '') ? 'text-ember' : 'text-ivory hover:text-ember'}`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            {link.label}
          </button>
        ))}
        <a
          href="https://www.linkedin.com/in/rahmat-agus-nuryady-2a402410b/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 px-8 py-3 bg-ember text-ivory rounded-full font-mono text-sm tracking-widest uppercase"
          onClick={() => setMenuOpen(false)}
        >
          Hire Me
        </a>
      </div>
    </>
  )
}
