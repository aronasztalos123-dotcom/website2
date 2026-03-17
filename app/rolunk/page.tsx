'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Users, Building2, Shield } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const partners = [
  {
    name: 'Vincze Ádám',
    role: 'Szakmai kollaborátor',
    desc: 'Tetőszerkezeti és ácsmunkák területén szakértő partner. Közös projektjeinken megbízható, precíziós kivitelezés.',
    icon: <Users className="w-5 h-5 text-cta" />,
    type: 'person',
  },
  {
    name: 'Sándor Benjamin',
    role: 'Szakmai kollaborátor',
    desc: 'Speciális bádogos és fémszerkezeti megoldások területén aktív együttműködő partner.',
    icon: <Users className="w-5 h-5 text-cta" />,
    type: 'person',
  },
  {
    name: 'Tetősipos Kft.',
    role: 'Vállalati partner',
    desc: 'Szakosított tetőfedő és tető-karbantartási cég. Nagyobb kapacitású projekteken szoros együttműködő partner.',
    icon: <Building2 className="w-5 h-5 text-cta" />,
    type: 'company',
  },
  {
    name: 'Mágusfacenter Kft.',
    role: 'Anyagbeszállítói partner',
    desc: 'Minőségi faanyagok és tetőszerkezeti kellékek megbízható hazai beszállítója.',
    icon: <Building2 className="w-5 h-5 text-cta" />,
    type: 'company',
  },
];

const materialPartners = [
  { name: 'Bramac', desc: 'Kiváló tetőcserepek: Reviva Novo, Novo', category: 'Tetőfedés' },
  { name: 'Terrán', desc: 'Synus, Zenit betoncserép rendszerek', category: 'Tetőfedés' },
  { name: 'Creaton', desc: 'Égetett agyagcserép + Quattro fóliarendszer', category: 'Tetőfedés' },
  { name: 'PREFA', desc: 'Alumínium csatorna- és lemezfedő rendszerek', category: 'Bádogosipar' },
  { name: 'VMZINC', desc: 'Cink-titán fémfedési megoldások', category: 'Bádogosipar' },
  { name: 'Bachl', desc: 'PIR hőszigeteléstechnikai termékek', category: 'Hőszigetelés' },
  { name: 'Velux', desc: 'Tetőablak rendszerek, napelemes redőnyökkel', category: 'Nyílászáró' },
  { name: 'VEKA', desc: 'Könnyűszerkezetes épületek és nyílászárók', category: 'Szerkezet' },
];

const values = [
  {
    icon: '🏆',
    title: 'Minőség',
    desc: 'Kizárólag tanúsított, kimagasló minőségű európai anyagok. Olcsó kompromisszum nélkül, mert a tető az épület legkritikusabb burka.',
  },
  {
    icon: '🤝',
    title: 'Megbízhatóság',
    desc: 'Betartjuk a határidőket, átlátható kommunikáció minden projektfázisban. Amit ígérünk, azt teljesítjük.',
  },
  {
    icon: '⏳',
    title: 'Tartósság',
    desc: 'Nem a gyors megoldást keressük, hanem azt, amelyik 30 év múlva sem okoz gondot. Statikailag helyes, rétegrend-pontos kivitelezés.',
  },
];

export default function RolunkPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-anthracite py-16 md:py-24 border-b border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-3">Rólunk</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Virth Sándor &{' '}
            <span className="italic text-metal-light">Csapata</span>
          </h1>
          <div className="divider-cta mb-5" />
          <p className="text-metal text-lg max-w-xl leading-relaxed">
            Kiváló tetőszerkezetek és fémfedések, személyes szakértelemmel és megbízható
            partnerhálózattal.
          </p>
        </div>
      </section>

      {/* ── OWNER BIO ── */}
      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div>
              <motion.div variants={fadeUp} className="aspect-[4/3] relative rounded-sm overflow-hidden">
                <Image
                  src="/profile.webp"
                  alt="Virth Sándor ácsmester"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-anthracite/40 to-transparent" />
              </motion.div>
            </div>
            <div>
              <motion.p variants={fadeUp} className="section-label mb-3">
                A mester
              </motion.p>
              <motion.h2 variants={fadeUp} className="section-heading mb-4">
                Virth Sándor
                <span className="block text-text-muted text-xl font-sans font-normal mt-1">
                  „Sanya"
                </span>
              </motion.h2>
              <motion.div variants={fadeUp} className="divider-cta mb-6" />
              <motion.div variants={fadeUp} className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  Ács, állványozó és bádogos egy személyben; ez ritkán fordul elő. Három egymással
                  szorosan összefüggő szakma egyszerre azt jelenti, hogy egy projekt során nem kell
                  koordinálni több alvállalkozót, és a felelősség osztott: mindent mi végzünk el,
                  mi is állunk mögötte.
                </p>
                <p>
                  A mindennapok leginkább arról szólnak, hogy a megrendelő kapjon tartós,
                  esztétikailag is rendben lévő megoldást. Bramac, PREFA, VMZINC. Nem véletlenül
                  ezekkel dolgozom: ezek azok az anyagok, amelyek mellé harminc év múlva sem
                  kell szégyenkeznem.
                </p>
                <p>
                  Veszprém megye és a Balaton-felvidék az „otthoni terep": ismerem az épületek
                  sajátosságait, az időjárást, és azt is, hogy kivel dolgozom együtt, ha nagyobb
                  kapacitás kell.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:+36709440231"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm"
                >
                  Hívjon most
                </a>
                <Link
                  href="/kapcsolat"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-anthracite hover:bg-anthracite text-anthracite hover:text-white font-medium rounded-sm transition-colors text-sm"
                >
                  Árajánlat kérése
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="bg-white py-16 md:py-24 border-y border-anthracite/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Szakmai hálózatunk
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-4 max-w-lg">
              Partner szakemberek és cégek
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {partners.map((partner, i) => (
                <motion.div
                  key={partner.name}
                  variants={fadeUp}
                  custom={i}
                  className="bg-off-white border border-anthracite/10 rounded-sm p-5 hover:border-cta/30 transition-colors"
                >
                  <div className="w-9 h-9 bg-anthracite rounded-sm flex items-center justify-center mb-4">
                    {partner.icon}
                  </div>
                  <div className="text-xs font-semibold tracking-widest uppercase text-metal mb-1">
                    {partner.role}
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">{partner.name}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{partner.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── MATERIAL PARTNERS ── */}
      <section className="bg-anthracite py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Anyagpartnereink
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4 max-w-lg">
              Csak tanúsított európai márkák
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {materialPartners.map((mat, i) => (
                <motion.div
                  key={mat.name}
                  variants={fadeUp}
                  custom={i}
                  className="bg-anthracite-light border border-metal/15 rounded-sm p-4 hover:border-metal/35 transition-colors"
                >
                  <div className="text-xs tracking-widest uppercase text-metal/60 mb-2">
                    {mat.category}
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1.5">{mat.name}</h3>
                  <p className="text-metal text-sm">{mat.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Értékeink
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading mb-4 max-w-lg">
              Ami minden munkánkat vezérli
            </motion.h2>
            <motion.div variants={fadeUp} className="divider-cta mb-10" />

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {values.map((val, i) => (
                <motion.div key={val.title} variants={fadeUp} custom={i} className="text-center">
                  <div className="text-5xl mb-5">{val.icon}</div>
                  <h3 className="font-serif text-2xl text-anthracite mb-3">{val.title}</h3>
                  <div className="w-8 h-[2px] bg-cta mx-auto mb-4" />
                  <p className="text-text-muted leading-relaxed">{val.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-anthracite py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4">
              Dolgozzunk együtt
            </motion.h2>
            <motion.p variants={fadeUp} className="text-metal mb-8 leading-relaxed">
              Kérjen ingyenes helyszíni felmérést, és megmutatjuk, mit tudunk tenni az Ön
              épületéért.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
              >
                Kapcsolatfelvétel
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
