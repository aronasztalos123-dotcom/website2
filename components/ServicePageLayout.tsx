'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export interface MaterialItem {
  name: string;
  desc: string;
  category?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface GalleryItem {
  label: string;
  sublabel?: string;
  src?: string;
}

interface ServicePageLayoutProps {
  badge: string;
  title: string;
  titleItalic: string;
  subtitle: string;
  services: ServiceItem[];
  materials: MaterialItem[];
  faq: FaqItem[];
  gallery: GalleryItem[];
  seoKeywords?: string[];
}

function AccordionItem({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="border border-anthracite/12 rounded-sm overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-off-white transition-colors"
      >
        <span className="font-medium text-text-primary pr-4 text-sm sm:text-base">{item.q}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-metal flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-metal flex-shrink-0" />
        )}
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 py-4 bg-off-white border-t border-anthracite/8 text-text-muted text-sm leading-relaxed"
        >
          {item.a}
        </motion.div>
      )}
    </motion.div>
  );
}

export function ServicePageLayout({
  badge,
  title,
  titleItalic,
  subtitle,
  services,
  materials,
  faq,
  gallery,
  seoKeywords,
}: ServicePageLayoutProps) {
  return (
    <>
      {/* Hero */}
      <section className="bg-anthracite py-16 md:py-24 border-b border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-3">{badge}</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            {title}
            <br />
            <span className="italic text-metal-light">{titleItalic}</span>
          </h1>
          <div className="divider-cta mb-5" />
          <p className="text-metal text-lg max-w-xl leading-relaxed">{subtitle}</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/kapcsolat"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm"
            >
              Ingyenes Felmérés
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+36709440231"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/25 hover:border-white/50 text-white font-medium rounded-sm transition-colors text-sm"
            >
              +36 70 944 0231
            </a>
          </div>
        </div>
      </section>

      {/* ── MIT KÍNÁLUNK ── */}
      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Szolgáltatásaink
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-4 max-w-lg">
              Mit kínálunk
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {services.map((svc, i) => (
                <motion.div
                  key={svc.title}
                  variants={fadeUp}
                  custom={i}
                  className="bg-white border border-anthracite/10 rounded-sm p-5 hover:border-cta/30 hover:shadow-sm transition-all"
                >
                  <div className="text-2xl mb-3">{svc.icon}</div>
                  <h3 className="font-semibold text-text-primary mb-2 text-sm sm:text-base">
                    {svc.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">{svc.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── MATERIALS ── */}
      <section className="bg-anthracite py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Felhasznált anyagok
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4 max-w-lg">
              Csak tanúsított márkák
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {materials.map((mat, i) => (
                <motion.div
                  key={mat.name}
                  variants={fadeUp}
                  custom={i}
                  className="bg-anthracite-light border border-metal/20 rounded-sm p-5 hover:border-metal/40 transition-colors"
                >
                  {mat.category && (
                    <div className="text-xs tracking-widest uppercase text-metal/60 mb-1.5">
                      {mat.category}
                    </div>
                  )}
                  <div className="font-semibold text-white text-lg mb-1">{mat.name}</div>
                  <p className="text-metal text-sm leading-relaxed">{mat.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Galéria
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-4 max-w-lg">
              Munkáink képekben
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
            >
              {gallery.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className={`relative rounded-sm overflow-hidden ${
                    i === 0
                      ? 'col-span-2 md:col-span-1 md:row-span-2 h-64 md:h-[22rem]'
                      : 'h-40 md:h-48'
                  }`}
                >
                  {item.src ? (
                    <>
                      <Image
                        src={item.src}
                        alt={item.label}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      {item.sublabel && (
                        <div className="absolute bottom-2 left-2 text-white text-xs bg-black/50 backdrop-blur-sm px-2 py-1 rounded-sm">
                          {item.sublabel}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full photo-placeholder">
                      <div>
                        <div className="text-xs font-mono">[{item.label}]</div>
                        {item.sublabel && (
                          <div className="text-xs text-metal/60 mt-1">{item.sublabel}</div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ / TECHNICAL ACCORDION ── */}
      <section className="bg-white py-16 md:py-24 border-y border-anthracite/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Technikai részletek
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-4">
              Gyakran kérdezett
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-8" />

            <motion.div variants={stagger} className="space-y-2">
              {faq.map((item, i) => (
                <AccordionItem key={i} item={item} index={i} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-anthracite py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4">
              Kérjen helyszíni felmérést
            </motion.h2>
            <motion.p variants={fadeUp} className="text-metal mb-8 leading-relaxed">
              Ingyenes, kötelezettségmentes helyszíni diagnosztikát végzünk, személyesen.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
              >
                Árajánlatot Kérek
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+36709440231"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 hover:border-white/60 text-white font-medium rounded-sm transition-colors text-sm hover:bg-white/5"
              >
                +36 70 944 0231
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hidden SEO keywords */}
      {seoKeywords && (
        <div className="sr-only" aria-hidden="true">
          {seoKeywords.join(', ')}
        </div>
      )}
    </>
  );
}
