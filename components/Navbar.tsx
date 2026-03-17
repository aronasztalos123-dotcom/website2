'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    href: '/szolgaltatasok/acsmunka',
    title: 'Ácsmesterség & Tetőszerkezetek',
    desc: 'Új szerkezetek, BSH tartók, javítás, diagnosztika',
    icon: '🏗️',
  },
  {
    href: '/szolgaltatasok/badogosipar',
    title: 'Bádogosipar & Fémfedések',
    desc: 'Korcolt lemez, PREFA csatorna, VMZINC rendszerek',
    icon: '🔩',
  },
  {
    href: '/szolgaltatasok/hoszigeteles',
    title: 'Hőszigetelés & Palacsere',
    desc: 'Bachl PIR, kőzetgyapot, napelem-előkészítés',
    icon: '🧱',
  },
  {
    href: '/szolgaltatasok/kulteri-szerkezetek',
    title: 'Kültéri Életterek',
    desc: 'Teraszfedés, Velux ablakok, VEKA szerkezetek',
    icon: '🌿',
  },
];

const navLinks = [
  { href: '/', label: 'Főoldal' },
  { href: '/anyagok', label: 'Anyagok' },
  { href: '/projektek', label: 'Projektek' },
  { href: '/rolunk', label: 'Rólunk' },
  { href: '/kapcsolat', label: 'Kapcsolat' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceDropOpen, setServiceDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setServiceDropOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        style={{ backgroundColor: '#2C2C2C' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 shadow-[0_2px_20px_rgba(0,0,0,0.3)]'
            : 'border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-24 md:h-28">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="relative w-20 h-20 flex-shrink-0 bg-white rounded-sm p-1">
                <Image
                  src="/logo.png"
                  alt="Virth Sándor logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <div className="text-white font-semibold text-sm leading-tight tracking-wide">
                  Virth Sándor
                </div>
                <div className="text-white/60 text-xs tracking-[0.15em] uppercase">
                  Ács · Állványozó · Bádogos
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/"
                className="text-white/80 hover:text-white text-sm font-medium transition-colors"
              >
                Főoldal
              </Link>

              {/* Services Dropdown */}
              <div ref={dropRef} className="relative">
                <button
                  onClick={() => setServiceDropOpen(!serviceDropOpen)}
                  className="flex items-center gap-1 text-white/80 hover:text-white text-sm font-medium transition-colors"
                  aria-expanded={serviceDropOpen}
                  aria-haspopup="true"
                >
                  Szolgáltatások
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      serviceDropOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {serviceDropOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] border border-white/10 shadow-2xl shadow-black/50 rounded-sm overflow-hidden"
                      style={{ backgroundColor: '#1A1A1A' }}
                    >
                      <div className="p-1">
                        <div className="grid grid-cols-2 gap-1">
                          {services.map((s) => (
                            <Link
                              key={s.href}
                              href={s.href}
                              onClick={() => setServiceDropOpen(false)}
                              className="flex gap-3 p-3 rounded-sm hover:bg-white/5 group transition-colors"
                            >
                              <span className="text-xl flex-shrink-0">{s.icon}</span>
                              <div>
                                <div className="text-white text-sm font-medium group-hover:text-white transition-colors leading-tight">
                                  {s.title}
                                </div>
                                <div className="text-white/50 text-xs mt-0.5 leading-tight">
                                  {s.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="border-t border-white/10 mt-1 pt-1 px-1 pb-1">
                          <Link
                            href="/kapcsolat"
                            onClick={() => setServiceDropOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-sm bg-cta/15 hover:bg-cta/25 transition-colors group"
                          >
                            <span className="text-cta-light text-sm font-medium">
                              Ingyenes helyszíni felmérés →
                            </span>
                            <span className="text-white/50 text-xs">Hívjon most</span>
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+36709440231"
                className="hidden md:flex items-center gap-2 text-white/90 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">+36 70 944 0231</span>
              </a>
              <Link
                href="/kapcsolat"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-cta hover:bg-cta-hover text-white text-sm font-medium rounded-sm transition-colors"
              >
                Árajánlat
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden text-white p-1.5"
                aria-label="Menü megnyitása"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[85vw] max-w-sm bg-anthracite overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-metal/20">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 flex-shrink-0">
                    <Image src="/logo.png" alt="Virth Sándor logo" fill className="object-contain" />
                  </div>
                  <span className="text-white font-semibold text-sm">Virth Sándor</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-metal hover:text-white p-1"
                  aria-label="Menü bezárása"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-white/90 hover:text-white font-medium border-b border-metal/10"
                >
                  Főoldal
                </Link>

                <div className="py-3 border-b border-metal/10">
                  <div className="text-metal text-xs tracking-widest uppercase mb-3">
                    Szolgáltatások
                  </div>
                  <div className="space-y-1 pl-2">
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 py-2 text-white/80 hover:text-white text-sm"
                      >
                        <span>{s.icon}</span>
                        <span>{s.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {navLinks.slice(1).map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-white/90 hover:text-white font-medium border-b border-metal/10"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="p-5 space-y-3 mt-4">
                <a
                  href="tel:+36709440231"
                  className="flex items-center justify-center gap-2 w-full py-3 border border-metal/30 text-white rounded-sm text-sm"
                >
                  <Phone className="w-4 h-4" />
                  +36 70 944 0231
                </a>
                <Link
                  href="/kapcsolat"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-cta hover:bg-cta-hover text-white rounded-sm text-sm font-medium transition-colors"
                >
                  Ingyenes Árajánlat
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-24 md:h-28" />
    </>
  );
}
