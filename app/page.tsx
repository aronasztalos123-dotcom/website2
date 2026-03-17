'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle, Shield, Wrench, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Data ─── */
const partners = [
  'Bramac', 'Terrán', 'Creaton', 'PREFA', 'VMZINC',
  'Bachl', 'Velux', 'VEKA', 'Tetősipos Kft.', 'Mágusfacenter Kft.',
];

const services = [
  {
    icon: '🏗️',
    title: 'Ácsmesterség & Tetőszerkezetek',
    desc: 'Új tetőszerkezetek, BSH ragasztott fatartók, statikai diagnosztika és tetőfelújítás.',
    href: '/szolgaltatasok/acsmunka',
    detail: 'Bramac · Terrán · Creaton',
  },
  {
    icon: '🔩',
    title: 'Bádogosipar & Fémfedések',
    desc: 'Korcolt lemezfedés, PREFA csatornarendszer, kémény- és falszegélyek.',
    href: '/szolgaltatasok/badogosipar',
    detail: 'PREFA · VMZINC',
  },
  {
    icon: '🧱',
    title: 'Hőszigetelés & Palacsere',
    desc: 'PIR táblás hőszigetelés, palatető teljes csere, napelem-előkészítés.',
    href: '/szolgaltatasok/hoszigeteles',
    detail: 'Bachl PIR · Kőzetgyapot',
  },
  {
    icon: '🌿',
    title: 'Kültéri Életterek',
    desc: 'Polikarbonát teraszfedés, Velux tetőablakok, VEKA könnyűszerkezetes házak.',
    href: '/szolgaltatasok/kulteri-szerkezetek',
    detail: 'Velux · VEKA · Thermowood',
  },
];

const whyUs = [
  {
    icon: <Shield className="w-6 h-6 text-cta" />,
    title: 'Tanúsított anyaghasználat',
    desc: 'Kizárólag tanúsított európai márkák: Bramac, Terrán, PREFA, VMZINC, Bachl, gyártói garanciával.',
  },
  {
    icon: <Wrench className="w-6 h-6 text-cta" />,
    title: 'Szakszerű kivitelezés',
    desc: 'Statikai diagnosztika, rétegrend-helyes beépítés, korábbi hibák feltárása és korrekciója.',
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-cta" />,
    title: 'Megbízható hálózat',
    desc: 'Partner kézművesek (Vincze Á., Sándor B.) és szakosított cégek biztosítják a kapacitást.',
  },
];

const featuredProjects = [
  {
    id: 1,
    title: 'Komplett tetőfelújítás',
    location: 'Balatonkenese',
    type: 'Ácsmunka',
    material: 'Terrán Zenit',
    badge: 'Ácsmunka',
    badgeColor: 'bg-blue-900/80',
    beforeSrc: '/Picturesofwork/felujitaskorhadtfa.jpg',
    afterSrc: '/Picturesofwork/tetofelujitas.jpg',
  },
  {
    id: 2,
    title: 'BSH tartós tetőszerkezet',
    location: 'Kádárta',
    type: 'Ácsmunka',
    material: 'Bramac Reviva Novo',
    badge: 'Ácsmunka',
    badgeColor: 'bg-blue-900/80',
    beforeSrc: '/Picturesofwork/szerkezet.jpg',
    afterSrc: '/Picturesofwork/tetofelul.jpg',
  },
  {
    id: 3,
    title: 'Korcolt lemezfedés',
    location: 'Herend',
    type: 'Bádogosipar',
    material: 'PREFA csatorna + lemez',
    badge: 'Bádogosipar',
    badgeColor: 'bg-slate-700/80',
    beforeSrc: '/Picturesofwork/falszerkezet.jpg',
    afterSrc: '/Picturesofwork/hazborito.jpg',
  },
  {
    id: 4,
    title: 'PIR hőszigetelés + palacsere',
    location: 'Márkó',
    type: 'Hőszigetelés',
    material: 'Bachl PIR',
    badge: 'Hőszigetelés',
    badgeColor: 'bg-amber-900/70',
    beforeSrc: '/Picturesofwork/szigeteles.jpg',
    afterSrc: '/Picturesofwork/tetofelujitas2.jpg',
  },
];

/* ─── PROJECT CARD with before/after toggle ─── */
function ProjectCard({ project }: { project: typeof featuredProjects[0] }) {
  const [showAfter, setShowAfter] = useState(false);
  const currentSrc = showAfter ? project.afterSrc : project.beforeSrc;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, boxShadow: '0 24px 48px rgba(0,0,0,0.3)' }}
      className="bg-anthracite rounded-sm overflow-hidden flex-shrink-0 w-72 md:w-80 snap-start"
    >
      {/* Image area */}
      <div className="relative h-48 overflow-hidden group">
        <Image
          src={currentSrc}
          alt={`${project.title} – ${showAfter ? 'utána' : 'előtte'} – ${project.location}`}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 288px, 320px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite/70 via-anthracite/10 to-transparent" />

        {/* Before/After toggle */}
        <div className="absolute top-3 right-3 flex rounded-sm overflow-hidden text-xs shadow-lg">
          <button
            onClick={() => setShowAfter(false)}
            className={`px-2.5 py-1.5 backdrop-blur-sm transition-colors ${
              !showAfter
                ? 'bg-cta text-white'
                : 'bg-black/50 text-white/70 hover:bg-black/70'
            }`}
          >
            Előtte
          </button>
          <button
            onClick={() => setShowAfter(true)}
            className={`px-2.5 py-1.5 backdrop-blur-sm transition-colors ${
              showAfter
                ? 'bg-cta text-white'
                : 'bg-black/50 text-white/70 hover:bg-black/70'
            }`}
          >
            Utána
          </button>
        </div>

        {/* Badge */}
        <span
          className={`absolute bottom-3 left-3 text-xs text-white font-medium px-2 py-1 rounded-sm backdrop-blur-sm ${project.badgeColor}`}
        >
          {project.badge}
        </span>
      </div>

      <div className="p-4">
        <div className="text-metal text-xs tracking-widest uppercase mb-1">{project.location}</div>
        <h3 className="text-white font-medium text-sm leading-snug">{project.title}</h3>
        <p className="text-metal text-xs mt-1">{project.material}</p>
      </div>
    </motion.div>
  );
}

/* ─── MAIN PAGE ─── */
export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center bg-anthracite overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <Image
            src="/Picturesofwork/hazborito.jpg"
            alt="Értékálló tetőszerkezet"
            fill
            className="object-cover object-right opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-anthracite via-anthracite/90 to-anthracite/30" />
        </div>

        {/* Subtle grid texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px),
              repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 60px)`,
          }}
        />
        {/* Metal accent line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-cta to-transparent opacity-60" />

        <div className="relative w-full px-6 sm:px-10 lg:px-16 py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} custom={0}>
              <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-metal border border-metal/30 px-3 py-1.5 rounded-sm mb-6">
                Veszprém megye · Balaton régió
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.08] mb-6"
            >
              Értékálló
              <br />
              <span className="italic text-metal-light">Tetőszerkezetek.</span>
              <br />
              Precíziós Kivitelezés.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-metal-light text-lg md:text-xl mb-10 leading-relaxed max-w-xl"
            >
              Ács · Állványozó · Bádogos, Bramac, PREFA, VMZINC és Bachl minőségi anyagokkal,
              Veszprém vármegyében és a Balaton-felvidéken.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 px-7 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
              >
                Ingyenes Helyszíni Felmérés
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projektek"
                className="inline-flex items-center gap-2 px-7 py-4 border border-white/30 hover:border-white/60 text-white font-medium rounded-sm transition-colors text-sm hover:bg-white/5"
              >
                Referenciák Megtekintése
              </Link>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/10"
            >
              {[
                { value: '15+', label: 'Év tapasztalat' },
                { value: '200+', label: 'Elvégzett projekt' },
                { value: '3', label: 'Szakma egy kézben' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-serif text-3xl text-white">{stat.value}</div>
                  <div className="text-metal text-sm mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <div className="w-[1px] h-8 bg-gradient-to-b from-transparent to-metal/50" />
          <div className="w-1 h-1 rounded-full bg-metal/50" />
        </motion.div>
      </section>

      {/* ── PARTNER TRUST BAR ── */}
      <section className="bg-anthracite-light border-y border-metal/15 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs tracking-[0.2em] uppercase text-metal mb-6">
            Partnereink és anyagszállítóink
          </p>
        </div>
        <div className="marquee-wrapper overflow-hidden">
          <div className="marquee-track flex items-center gap-12 animate-marquee whitespace-nowrap">
            {[...partners, ...partners].map((partner, i) => (
              <div
                key={i}
                className="flex-shrink-0 text-metal/50 hover:text-metal font-semibold text-sm tracking-wide transition-colors cursor-default uppercase"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="bg-off-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="mb-14"
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Mit kínálunk
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading max-w-xl">
              Négy szakma, egy kézből
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mt-4" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {services.map((service, i) => (
              <motion.div key={service.href} variants={fadeUp} custom={i}>
                <Link
                  href={service.href}
                  className="block card-dark p-6 group hover:border-metal/40 transition-all duration-300 h-full"
                >
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <div className="w-8 h-[1px] bg-metal/40 mb-4 group-hover:w-14 transition-all duration-300" />
                  <h3 className="text-white font-serif text-lg leading-tight mb-3 group-hover:text-metal-light transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-metal text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="text-xs text-metal/60 font-medium mb-4">{service.detail}</div>
                  <div className="flex items-center gap-1.5 text-cta text-sm font-medium">
                    Részletek
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="bg-anthracite py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center"
          >
            {/* Left */}
            <div>
              <motion.p variants={fadeUp} className="section-label mb-3">
                Miért válasszon minket
              </motion.p>
              <motion.h2 variants={fadeUp} className="section-heading-light mb-4">
                Tökéletesre épül. Évtizedekig kitart.
              </motion.h2>
              <motion.div variants={fadeUp} className="divider-cta mb-8" />
              <motion.p variants={fadeUp} className="text-metal leading-relaxed mb-10">
                Nem az olcsó megoldást kínáljuk, hanem azt, amelyik 30 év múlva sem okoz gondot.
                Kiváló anyagok, statikailag helyes beépítés, és egy tapasztalt szakmai hálózat
                garanciája minden munkánál.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="/rolunk"
                  className="inline-flex items-center gap-2 text-cta hover:text-cta-light font-medium text-sm transition-colors"
                >
                  Ismerje meg csapatunkat
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>

            {/* Right: feature cards */}
            <motion.div variants={stagger} className="space-y-4">
              {whyUs.map((item, i) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4 p-5 bg-anthracite-light border border-metal/15 rounded-sm hover:border-metal/30 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-anthracite rounded-sm flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-serif text-lg mb-1.5">{item.title}</h3>
                    <p className="text-metal text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="bg-off-white py-20 md:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
          >
            <div>
              <motion.p variants={fadeUp} className="section-label mb-3">
                Referenciák
              </motion.p>
              <motion.h2 variants={fadeUp} className="section-heading">
                Elvégzett munkáink
              </motion.h2>
              <motion.div variants={fadeUp} className="divider-cta mt-4" />
            </div>
            <motion.div variants={fadeUp}>
              <Link
                href="/projektek"
                className="inline-flex items-center gap-2 text-sm font-medium text-anthracite hover:text-cta transition-colors"
              >
                Összes projekt
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Horizontal scroll */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 sm:px-6 pb-4 max-w-7xl mx-auto"
        >
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          <div className="flex-shrink-0 w-72 md:w-80 snap-start flex items-center justify-center bg-anthracite/5 border-2 border-dashed border-anthracite/20 rounded-sm">
            <Link
              href="/projektek"
              className="flex flex-col items-center gap-2 text-anthracite/50 hover:text-anthracite transition-colors p-8 text-center"
            >
              <div className="text-3xl">→</div>
              <span className="text-sm font-medium">Összes referencia megtekintése</span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── TESTIMONIAL / TRUST ── */}
      <section className="bg-white py-16 border-y border-anthracite/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex justify-center gap-0.5 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-cta text-cta" />
              ))}
            </motion.div>
            <motion.blockquote
              variants={fadeUp}
              className="font-serif text-2xl md:text-3xl text-anthracite italic leading-relaxed mb-6"
            >
              „Precíz munka, kiváló anyagok, és pontosan tartotta a határidőt.
              Balatonkenesei nyaralóm tetőjét teljesen megújította. Mesteri kivitelezés."
            </motion.blockquote>
            <motion.p variants={fadeUp} className="text-text-muted text-sm">
              Kovács András, Balatonkenese
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="bg-anthracite py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #8A9BA8 0px, #8A9BA8 1px, transparent 1px, transparent 40px)`,
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cta/40 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-4">
              Következő lépés
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4">
              Kérjen ingyenes helyszíni felmérést
            </motion.h2>
            <motion.p variants={fadeUp} className="text-metal text-lg mb-10 leading-relaxed">
              Olvassa el az anyagokat, vagy kérjen azonnal ajánlatot. Minden megkeresésre
              késő délután visszatérünk, mivel nappali munkaidőben kivitelezésen vagyunk.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors shadow-lg shadow-cta/20 text-sm"
              >
                Árajánlatot Kérek
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+36709440231"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 hover:border-white/60 text-white font-medium rounded-sm transition-colors hover:bg-white/5 text-sm"
              >
                +36 70 944 0231
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
