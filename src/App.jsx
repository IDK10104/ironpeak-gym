import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight, ArrowUpRight, Dumbbell, Check,
  Menu, X, Phone, Mail, MapPin, Plus, Minus,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const PHONE = '+49 89 12345678'
const PHONE_RAW = '+4989112345678'
const EMAIL = 'info@ironpeak-gym.de'

/* ── Navbar ─────────────────────────────────────────────────── */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  // trap focus in mobile menu & close on Escape
  useEffect(() => {
    if (!open) return
    const el = menuRef.current
    const focusable = el?.querySelectorAll('a, button')
    focusable?.[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = [
    { label: 'Kurse', href: '#kurse' },
    { label: 'Trainer', href: '#trainer' },
    { label: 'Mitgliedschaft', href: '#mitgliedschaft' },
    { label: 'Kontakt', href: '#kontakt' },
  ]

  return (
    <>
      <nav
        aria-label="Hauptnavigation"
        className="fixed inset-x-0 top-0 z-50 bg-white border-b border-line"
      >
        <div className="max-w-screen-xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); history.replaceState(null, '', '/') }}
            aria-label="IronPeak – zurück nach oben"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
          >
            <Dumbbell className="h-5 w-5 text-red" strokeWidth={2.5} aria-hidden="true" />
            <span className="font-display font-black text-2xl tracking-widest uppercase text-ink">
              IRONPEAK
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink transition-colors duration-150 hover:text-red relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-red scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 bg-red text-white text-sm font-semibold px-6 py-2.5 hover:bg-red-dark transition-colors active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
            >
              Probetraining <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Navigationsmenü öffnen"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`lg:hidden p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded ${scrolled ? 'text-ink' : 'text-white'}`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigationsmenü"
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-200 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-white" />
        <div className="relative px-8 pt-5 pb-12 h-full flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <span className="font-display font-black text-2xl tracking-widest text-ink" aria-hidden="true">IRONPEAK</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Menü schließen"
              className="p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
            >
              <X className="h-5 w-5 text-ink" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile Navigation">
            <ul className="flex flex-col gap-0">
              {links.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block font-display font-black text-5xl text-ink uppercase py-4 border-b border-line tracking-tight leading-none hover:text-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#kontakt"
            onClick={() => setOpen(false)}
            className="mt-auto flex items-center justify-center gap-2 bg-red text-white font-semibold py-4 text-sm hover:bg-red-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
          >
            Kostenloses Probetraining
          </a>
        </div>
      </div>
    </>
  )
}

/* ── Hero ────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-text > *', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.1 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="min-h-dvh grid lg:grid-cols-2">
      {/* Left — text */}
      <div className="flex flex-col justify-end px-6 sm:px-8 lg:px-16 pb-16 pt-28 bg-soft order-2 lg:order-1">
        <div className="hero-text">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2 w-2 rounded-full bg-green-500 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold text-ink/50 uppercase tracking-widest">
              Heute geöffnet&nbsp;·&nbsp;6:00–23:00
            </span>
          </div>
          <h1
            id="hero-heading"
            className="font-display font-black text-ink uppercase leading-[0.88] tracking-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}
          >
            Stärker.<br />
            Schneller.<br />
            <span className="text-red italic">Du.</span>
          </h1>
          <p className="text-muted leading-relaxed max-w-sm mb-10 text-base">
            Münchens modernste Trainingshalle. Keine versteckten Kosten, keine langen Verträge&nbsp;— nur Ergebnisse.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 bg-red text-white font-semibold px-7 py-4 text-sm hover:bg-red-dark transition-colors active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
            >
              Jetzt kostenlos testen
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#kurse"
              className="inline-flex items-center gap-2 border-2 border-ink text-ink font-semibold px-7 py-4 text-sm hover:bg-ink hover:text-white transition-colors active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              Kursplan ansehen
            </a>
          </div>

          {/* Stat strip */}
          <div className="mt-14 grid grid-cols-3 gap-0 border-t border-line pt-8" aria-label="Kennzahlen">
            {[
              ['1.400+', 'Mitglieder'],
              ['22', 'Trainer'],
              ['6–23 Uhr', 'Täglich geöffnet'],
            ].map(([n, l]) => (
              <div key={l} className="pr-6">
                <p className="font-display font-black text-3xl text-ink" aria-label={`${n} ${l}`}>{n}</p>
                <p className="text-xs text-muted uppercase tracking-widest mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — image */}
      <div className="relative min-h-[50vh] lg:min-h-0 order-1 lg:order-2 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80"
          alt="Athletin trainiert im IronPeak Gym München"
          width="1400"
          height="1867"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 bottom-0 w-2 bg-red" aria-hidden="true" />
        <div
          className="absolute bottom-0 left-2 right-0 bg-gradient-to-t from-black/70 to-transparent px-8 py-6"
          aria-hidden="true"
        >
          <p className="font-display font-black text-white text-xl uppercase tracking-widest leading-none">
            Leopoldstr. 12
          </p>
          <p className="text-white/60 text-xs uppercase tracking-widest mt-1">80802 München-Schwabing</p>
        </div>
      </div>
    </section>
  )
}

/* ── Offer Band ──────────────────────────────────────────────── */
function OfferBand() {
  const trackRef = useRef(null)
  const items = ['HIIT', 'KRAFTTRAINING', 'CROSSFIT', 'YOGA', 'BOXING', 'PILATES', 'SPINNING', 'FUNCTIONAL FITNESS']
  const doubled = [...items, ...items]

  useEffect(() => {
    if (!trackRef.current) return
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    })
    return () => tween.kill()
  }, [])

  return (
    <div className="bg-ink overflow-hidden py-3.5 select-none" aria-hidden="true">
      <div ref={trackRef} className="flex whitespace-nowrap will-change-transform">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 mx-5 shrink-0">
            <span className="font-display font-black text-white text-sm tracking-[0.25em] uppercase">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-red flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── About ───────────────────────────────────────────────────── */
function About() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.about-img', { x: -40, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      gsap.from('.about-text > *', { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} aria-labelledby="about-heading" className="py-24 lg:py-36">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-16 items-center">
        <div className="about-img relative">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80"
            alt="Moderner Trainingsraum im IronPeak Gym mit Gewichten und Geräten"
            width="900"
            height="1125"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-red hidden lg:flex flex-col items-center justify-center text-white text-center p-4" aria-hidden="true">
            <p className="font-display font-black text-4xl leading-none">10</p>
            <p className="text-[10px] uppercase tracking-widest mt-1 leading-tight">Jahre<br/>Erfahrung</p>
          </div>
        </div>

        <div className="about-text">
          <p className="text-xs uppercase tracking-[0.3em] text-red mb-4">╱ Über uns</p>
          <h2
            id="about-heading"
            className="font-display font-black text-ink uppercase leading-none tracking-tight mb-8"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Kein Schnickschnack.<br />Nur Training.
          </h2>
          <p className="text-muted leading-relaxed mb-6 text-base">
            IronPeak wurde 2014 in München-Schwabing gegründet&nbsp;— mit einer simplen Idee: eine Trainingshalle, die tatsächlich funktioniert. Keine riesigen Spa-Bereiche, keine verstaubten Geräte, kein Gedränge.
          </p>
          <p className="text-muted leading-relaxed mb-10 text-base">
            Dafür: 1.200&nbsp;m² modern ausgestattete Trainingsfläche, 22 zertifizierte Trainer und ein Kursplan mit über 30 Einheiten pro Woche.
          </p>
          <dl className="grid grid-cols-2 gap-0 border border-line">
            {[
              ['1.200 m²', 'Trainingsfläche'],
              ['30+', 'Kurse pro Woche'],
              ['Keine', 'langen Verträge'],
              ['24/5', 'Mit Schlüsselkarte'],
            ].map(([n, l]) => (
              <div key={l} className="border-b border-r border-line p-5 last:border-r-0 [&:nth-last-child(-n+2)]:border-b-0">
                <dt className="text-xs text-muted">{l}</dt>
                <dd className="font-display font-black text-2xl text-ink mt-1">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ── Classes ─────────────────────────────────────────────────── */
function Classes() {
  const ref = useRef(null)
  const SCHEDULE = [
    { time: '06:15', name: 'HIIT & Burn', trainer: 'Thomas K.', level: 'Alle Level', featured: true },
    { time: '07:30', name: 'Yoga Flow', trainer: 'Lisa M.', level: 'Anfänger', featured: false },
    { time: '09:00', name: 'Krafttraining', trainer: 'Markus B.', level: 'Fortgeschrittene', featured: false },
    { time: '12:00', name: 'Mittagssport', trainer: 'Jana S.', level: 'Alle Level', featured: false },
    { time: '17:30', name: 'CrossFit WOD', trainer: 'Felix R.', level: 'Fortgeschrittene', featured: true },
    { time: '18:45', name: 'Pilates Core', trainer: 'Sophia W.', level: 'Alle Level', featured: false },
    { time: '19:30', name: 'Boxing Basics', trainer: 'David H.', level: 'Anfänger', featured: false },
    { time: '20:15', name: 'Abend-Yoga', trainer: 'Lisa M.', level: 'Alle Level', featured: false },
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.kurs-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 30, opacity: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="kurse" ref={ref} aria-labelledby="kurse-heading" className="py-24 bg-soft">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red mb-3" aria-hidden="true">╱ Kursplan</p>
            <h2
              id="kurse-heading"
              className="font-display font-black text-ink uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              Heute im Programm.
            </h2>
          </div>
          <p className="text-sm text-muted max-w-xs">Alle Kurse inklusive in der Pro- und Elite-Mitgliedschaft.</p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line list-none" role="list">
          {SCHEDULE.map((k, i) => (
            <li key={i} className="kurs-card bg-white group hover:bg-ink transition-colors duration-200 cursor-pointer focus-within:ring-2 focus-within:ring-red">
              <article className="p-6 h-full flex flex-col">
                <p className="font-display font-black text-4xl text-ink group-hover:text-white leading-none mb-4 tabular-nums">{k.time}</p>
                <h3 className="font-display font-black text-xl text-ink group-hover:text-white uppercase tracking-tight leading-tight mb-2">{k.name}</h3>
                <p className="text-sm text-muted group-hover:text-white/70 mb-auto">{k.trainer}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className={`text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 text-white ${k.featured ? 'bg-red' : 'bg-ink group-hover:bg-white/20'}`}>
                    {k.level}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-red transition-colors" aria-hidden="true" />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Trainers ────────────────────────────────────────────────── */
function Trainers() {
  const ref = useRef(null)
  const TEAM = [
    { name: 'Thomas Krause', role: 'Head Coach · HIIT & Ausdauer', years: '8 Jahre', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=700&q=80&fit=crop' },
    { name: 'Lisa Maier', role: 'Yoga & Pilates', years: '5 Jahre', img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&q=80&fit=crop' },
    { name: 'Markus Bauer', role: 'Kraft & Kondition', years: '10 Jahre', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=700&q=80&fit=crop' },
    { name: 'Jana Schmidt', role: 'CrossFit L2 · Functional', years: '6 Jahre', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80&fit=crop' },
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.trainer-item', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="trainer" ref={ref} aria-labelledby="trainer-heading" className="py-24 lg:py-36">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red mb-3" aria-hidden="true">╱ Das Team</p>
            <h2
              id="trainer-heading"
              className="font-display font-black text-ink uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              Deine Trainer.
            </h2>
          </div>
          <a
            href="#kontakt"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-red transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
          >
            Alle Trainer <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-6 list-none" role="list">
          {TEAM.map((t) => (
            <li key={t.name} className="trainer-item group cursor-pointer">
              <article>
                <div className="overflow-hidden mb-4 aspect-[3/4]">
                  <img
                    src={t.img}
                    alt={`${t.name}, ${t.role}`}
                    width="700"
                    height="933"
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                  />
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display font-black text-ink text-lg uppercase tracking-tight leading-tight">{t.name}</p>
                    <p className="text-xs text-muted mt-1">{t.role}</p>
                  </div>
                  <span className="text-[10px] font-semibold text-red uppercase tracking-widest whitespace-nowrap pt-1">{t.years}</span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Pricing ─────────────────────────────────────────────────── */
function Pricing() {
  const ref = useRef(null)
  const PLANS = [
    {
      name: 'Basis', price: '39', desc: 'Für Einsteiger.',
      features: ['Freier Gerätezugang', 'Umkleiden & Schließfach', '2 Kurse pro Woche', 'Fitness-Check'],
      cta: 'Starten', featured: false,
    },
    {
      name: 'Pro', price: '64', desc: 'Unser beliebtester Plan.',
      features: ['Freier Gerätezugang', 'Sauna inklusive', 'Unbegrenzte Kurse', '1× Personal Training/Monat', 'Ernährungsberatung'],
      cta: 'Ausprobieren', featured: true,
    },
    {
      name: 'Elite', price: '99', desc: 'Alles, was du brauchst.',
      features: ['Freier Gerätezugang', 'VIP-Umkleide & Sauna', 'Unbegrenzte Kurse', '4× Personal Training/Monat', 'Ernährungsplan', 'Vorrangige Buchung'],
      cta: 'Jetzt beitreten', featured: false,
    },
  ]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.plan-box', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 40, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="mitgliedschaft" ref={ref} aria-labelledby="pricing-heading" className="py-24 bg-ink">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-red mb-3" aria-hidden="true">╱ Mitgliedschaft</p>
          <h2
            id="pricing-heading"
            className="font-display font-black text-white uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
          >
            Kein Abo-Dschungel.
          </h2>
          <p className="text-white/80 mt-4 max-w-md">Monatlich kündbar. Keine Anmeldegebühr. Keine versteckten Kosten.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-0 border border-white/10">
          {PLANS.map((p, i) => (
            <article
              key={p.name}
              className={`plan-box p-8 lg:p-10 flex flex-col ${p.featured ? 'bg-red' : ''} ${i < 2 ? 'border-b lg:border-b-0 lg:border-r border-white/10' : ''}`}
              aria-label={`${p.name}-Plan: €${p.price} pro Monat${p.featured ? ' — Empfohlen' : ''}`}
            >
              {p.featured && (
                <span className="self-start text-[10px] uppercase tracking-widest font-semibold bg-white/20 text-white px-3 py-1 mb-5">
                  Empfohlen
                </span>
              )}
              <h3 className="font-display font-black text-5xl text-white uppercase tracking-tight">{p.name}</h3>
              <p className="text-sm mt-1 mb-6 text-white/70">{p.desc}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-display font-black text-6xl tracking-tight text-white">€{p.price}</span>
                <span className="text-sm text-white/70">/Monat</span>
              </div>
              <ul className="flex flex-col gap-3.5 mb-10 flex-1 list-none" role="list">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.featured ? 'text-white' : 'text-red'}`} strokeWidth={2.5} aria-hidden="true" />
                    <span className={p.featured ? 'text-white' : 'text-white/80'}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#kontakt"
                className={`flex items-center justify-center gap-2 font-semibold py-3.5 text-sm transition-all active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  p.featured
                    ? 'bg-white text-red hover:bg-white/90 focus-visible:ring-white'
                    : 'border border-white/30 text-white hover:border-white/70 focus-visible:ring-white'
                }`}
              >
                {p.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── FAQ ─────────────────────────────────────────────────────── */
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)
  const ITEMS = [
    { q: 'Gibt es eine Probestunde?', a: 'Ja! Dein erstes Training ist komplett kostenlos und unverbindlich. Melde dich einfach über unser Kontaktformular an.' },
    { q: 'Wie lange ist die Mindestlaufzeit?', a: 'Alle Mitgliedschaften sind monatlich kündbar. Keine langen Verträge, keine Kündigungsfristen.' },
    { q: 'Brauche ich Vorkenntnisse?', a: 'Nein. Wir haben Kurse und Trainer für alle Level — von Anfänger bis Profi. Unser Team hilft dir beim Einstieg.' },
    { q: 'Ist Parkplatz vorhanden?', a: 'Ja, wir haben 20 kostenlose Parkplätze direkt vor dem Gebäude. Außerdem sind wir mit der U3 (Scheidplatz) gut erreichbar.' },
    { q: 'Kann ich meinen Plan später wechseln?', a: 'Natürlich. Du kannst jederzeit zum Monatsende auf ein anderes Paket wechseln — ohne Aufpreis.' },
  ]

  return (
    <section aria-labelledby="faq-heading" className="py-24 bg-soft">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red mb-3" aria-hidden="true">╱ FAQ</p>
            <h2
              id="faq-heading"
              className="font-display font-black text-ink uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              Häufige Fragen.
            </h2>
            <p className="text-muted mt-6 leading-relaxed text-base">Noch etwas offen? Schreib uns einfach.</p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-red hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
            >
              Kontakt aufnehmen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div>
            <dl>
              {ITEMS.map((item, i) => {
                const isOpen = openIdx === i
                const panelId = `faq-panel-${i}`
                const btnId = `faq-btn-${i}`
                return (
                  <div key={i} className="border-b border-line first:border-t">
                    <dt>
                      <button
                        id={btnId}
                        onClick={() => setOpenIdx(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full flex items-center justify-between py-5 text-left gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded"
                      >
                        <span className="font-semibold text-ink group-hover:text-red transition-colors text-base">{item.q}</span>
                        {isOpen
                          ? <Minus className="h-4 w-4 text-red shrink-0" aria-hidden="true" />
                          : <Plus className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
                        }
                      </button>
                    </dt>
                    <dd
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      hidden={!isOpen}
                      className="pb-5"
                    >
                      <p className="text-muted text-sm leading-relaxed">{item.a}</p>
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ─────────────────────────────────────────────────── */
function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', msg: '' })
  const firstErrRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Demo: always succeed
    setSent(true)
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <section id="kontakt" aria-labelledby="kontakt-heading" className="py-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Info */}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-red mb-3" aria-hidden="true">╱ Kontakt</p>
            <h2
              id="kontakt-heading"
              className="font-display font-black text-ink uppercase leading-none tracking-tight mb-8"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
            >
              Dein erstes<br />Training<br />ist gratis.
            </h2>
            <p className="text-muted leading-relaxed mb-10 max-w-sm text-base">
              Schreib uns kurz und wir vereinbaren dein kostenloses Probetraining&nbsp;— ohne Verpflichtung.
            </p>
            <address className="not-italic flex flex-col gap-6">
              <a href={`tel:${PHONE_RAW}`} className="flex items-center gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded">
                <span className="h-10 w-10 border border-line flex items-center justify-center group-hover:border-red group-hover:bg-red transition-colors duration-150 shrink-0" aria-hidden="true">
                  <Phone className="h-4 w-4 text-muted group-hover:text-white transition-colors duration-150" aria-hidden="true" />
                </span>
                <span className="text-sm text-ink group-hover:text-red transition-colors duration-150">{PHONE}</span>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red rounded">
                <span className="h-10 w-10 border border-line flex items-center justify-center group-hover:border-red group-hover:bg-red transition-colors duration-150 shrink-0" aria-hidden="true">
                  <Mail className="h-4 w-4 text-muted group-hover:text-white transition-colors duration-150" aria-hidden="true" />
                </span>
                <span className="text-sm text-ink group-hover:text-red transition-colors duration-150">{EMAIL}</span>
              </a>
              <div className="flex items-center gap-4">
                <span className="h-10 w-10 border border-line flex items-center justify-center shrink-0" aria-hidden="true">
                  <MapPin className="h-4 w-4 text-muted" aria-hidden="true" />
                </span>
                <span className="text-sm text-ink">Leopoldstr. 12, 80802 München</span>
              </div>
            </address>
          </div>

          {/* Form */}
          <div className="border border-line p-8 lg:p-10">
            {sent ? (
              <div className="py-16 text-center" role="alert" aria-live="assertive">
                <div className="h-12 w-12 mx-auto bg-red flex items-center justify-center mb-6" aria-hidden="true">
                  <Check className="h-6 w-6 text-white" strokeWidth={2.5} />
                </div>
                <p className="font-display font-black text-ink text-3xl uppercase mb-3">Danke!</p>
                <p className="text-muted text-sm">Wir melden uns so schnell wie möglich.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Kontaktformular">
                <div className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs uppercase tracking-widest text-muted mb-2 font-semibold">
                      Name <span aria-label="Pflichtfeld">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Max Mustermann"
                      value={form.name}
                      onChange={update('name')}
                      className="w-full border border-line px-4 py-3 text-ink placeholder-muted/40 focus:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-red transition-colors text-sm min-h-[44px]"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs uppercase tracking-widest text-muted mb-2 font-semibold">
                      E-Mail <span aria-label="Pflichtfeld">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      placeholder="max@beispiel.de"
                      value={form.email}
                      onChange={update('email')}
                      className="w-full border border-line px-4 py-3 text-ink placeholder-muted/40 focus:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-red transition-colors text-sm min-h-[44px]"
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs uppercase tracking-widest text-muted mb-2 font-semibold">
                      Nachricht
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      placeholder="Wann möchtest du kommen? Hast du Vorkenntnisse?"
                      value={form.msg}
                      onChange={update('msg')}
                      className="w-full border border-line px-4 py-3 text-ink placeholder-muted/40 focus:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-red transition-colors text-sm resize-none"
                    />
                  </div>

                  <p className="text-xs text-muted">Mit * markierte Felder sind Pflichtfelder.</p>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 bg-red text-white font-semibold py-4 text-sm hover:bg-red-dark transition-colors active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2 min-h-[44px]"
                  >
                    Probetraining anfragen <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ──────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-ink px-6 sm:px-8 py-10" aria-label="Seitenende">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/10 pb-8 mb-8">
          <div className="flex items-center gap-3">
            <Dumbbell className="h-5 w-5 text-red" strokeWidth={2.5} aria-hidden="true" />
            <span className="font-display font-black text-white text-xl tracking-widest">IRONPEAK</span>
          </div>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-red text-white font-semibold px-6 py-2.5 text-sm hover:bg-red-dark transition-colors active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red focus-visible:ring-offset-2"
          >
            Kostenlos testen <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-white/60 text-xs">© 2026 IronPeak Gym München. Alle Rechte vorbehalten.</p>
          <nav aria-label="Rechtliche Links">
            <ul className="flex gap-6 text-xs text-white/60 list-none" role="list">
              <li><a href="#" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded">Datenschutz</a></li>
              <li><a href="#" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded">Impressum</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}

/* ── App ─────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Zum Hauptinhalt springen</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <OfferBand />
        <About />
        <Classes />
        <Trainers />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
