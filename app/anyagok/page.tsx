'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const materialGroups = [
  {
    category: 'Tetőcserepek & Héjazat',
    icon: '🏗️',
    brands: [
      {
        name: 'Bramac Reviva Novo',
        brand: 'Bramac',
        desc: 'A piac egyik legkeresettebb, kiváló minőségű betoncserepje. Antracit árnyalatban különösen mutatós, modern épületeken. Gyártói garancia: 30 év.',
        specs: ['Súly: 48 kg/m²', 'Hajlásszög: min. 16°', 'Szín: antracit + 6 variáció'],
        href: '/szolgaltatasok/acsmunka',
        badge: 'Legkeresettebb',
      },
      {
        name: 'Bramac Novo',
        brand: 'Bramac',
        desc: 'Klasszikus profilú Bramac betoncserép: megbízható minőség, széles szín- és méretpaletta.',
        specs: ['Súly: 46 kg/m²', 'Hajlásszög: min. 16°', 'Garancia: 30 év'],
        href: '/szolgaltatasok/acsmunka',
        badge: null,
      },
      {
        name: 'Terrán Synus',
        brand: 'Terrán',
        desc: 'Modern, lapos profilú betoncserép: letisztult, minimalista esztétika.',
        specs: ['Hajlásszög: min. 17°', 'Szín: 8 variáció', 'Garancia: 30 év'],
        href: '/szolgaltatasok/acsmunka',
        badge: null,
      },
      {
        name: 'Terrán Zenit',
        brand: 'Terrán',
        desc: 'Hagyományos profilú, tartós Terrán betoncserép: tökéletes illeszkedés régebbi épületstílusokhoz is.',
        specs: ['Hajlásszög: min. 22°', 'Szín: 10+ variáció', 'Garancia: 30 év'],
        href: '/szolgaltatasok/acsmunka',
        badge: null,
      },
      {
        name: 'Creaton + Quattro fólia',
        brand: 'Creaton',
        desc: 'Égetett agyagcserép Creaton Quattro diffúziós fóliarendszerrel: alacsony hajlású tetőkön is alkalmazható.',
        specs: ['Hajlásszög: min. 14° (Quattro-val)', 'Anyag: égetett agyag', 'Garancia: 30 év'],
        href: '/szolgaltatasok/acsmunka',
        badge: 'Alacsony hajláshoz',
      },
    ],
  },
  {
    category: 'Fémfedések & Csatornarendszerek',
    icon: '🔩',
    brands: [
      {
        name: 'PREFA',
        brand: 'PREFA',
        desc: 'Kiváló minőségű alumínium rendszer: csatornák, lefolyók, ereszcsatornák és lemezfedő elemek. Korrózióálló, 40+ éves élettartam, sokszínű paletta.',
        specs: ['Anyag: alumínium', 'Élettartam: 40+ év', 'Bevonat: Prefalz'],
        href: '/szolgaltatasok/badogosipar',
        badge: 'Gyártói kedvenc',
      },
      {
        name: 'VMZINC',
        brand: 'VMZINC',
        desc: 'Cink-titán lemezfedő rendszer: természetes szürkés patinásodás, rendkívüli viharállóság és egyedi, igényes esztétika.',
        specs: ['Anyag: cink-titán', 'Élettartam: 60+ év', 'Patinásodás: természetes'],
        href: '/szolgaltatasok/badogosipar',
        badge: null,
      },
    ],
  },
  {
    category: 'Hőszigetelés',
    icon: '🧱',
    brands: [
      {
        name: 'Bachl PIR',
        brand: 'Bachl',
        desc: 'Polizocianurát merev szigeteléstábla: a legjobb lambda-érték (0,022 W/mK) azonos vastagsággal. Kiemelkedő hatékonyság korlátolt szerkezeti magasság esetén.',
        specs: ['Lambda: 0,022 W/mK', 'Vastagsági tartomány: 20–200 mm', 'Tűzállóság: E osztály'],
        href: '/szolgaltatasok/hoszigeteles',
        badge: 'Leghatékonyabb',
      },
      {
        name: 'Kőzetgyapot',
        brand: 'Mineral wool',
        desc: 'Vulkáni kőzetből készült ásványi gyapot: tűzálló (A1), páraáteresztő, kiváló hangszigetelő. Padlástér és rétegelt tető szigetelésére.',
        specs: ['Lambda: 0,035–0,038 W/mK', 'Tűzállóság: A1', 'Páraáteresztő: igen'],
        href: '/szolgaltatasok/hoszigeteles',
        badge: null,
      },
    ],
  },
  {
    category: 'Nyílászárók & Könnyűszerkezetes rendszerek',
    icon: '🪟',
    brands: [
      {
        name: 'Velux',
        brand: 'Velux',
        desc: 'Magas szintű tetőablak rendszerek: GGL (fa), GGU (műanyag), napelemes redőnyök, szúnyoghálók. A legjobb megoldás tetőtéri bevilágításhoz.',
        specs: ['Típus: GGL/GGU/Integra Solar', 'Redőny: napelemes / elektromos', 'Beépítési mélység: 100mm'],
        href: '/szolgaltatasok/kulteri-szerkezetek',
        badge: null,
      },
      {
        name: 'VEKA',
        brand: 'VEKA',
        desc: 'Német gyártású könnyűszerkezetes hétvégi házak: moduláris összeállítás, gyors beépítés. Tökéletes Balaton-parti telkekre és vendégházaknak.',
        specs: ['Típus: moduláris klt. ház', 'Összeszerlési idő: 3–5 nap', 'Besorolás: B, C osztály'],
        href: '/szolgaltatasok/kulteri-szerkezetek',
        badge: 'Balatoni kedvenc',
      },
    ],
  },
];

export default function AnyagokPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-anthracite py-16 md:py-24 border-b border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-3">Anyagok</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Minőségi{' '}
            <span className="italic text-metal-light">Anyagok</span>
          </h1>
          <div className="divider-cta mb-5" />
          <p className="text-metal text-lg max-w-xl leading-relaxed">
            Kizárólag tanúsított európai márkák, gyártói garanciával. A minőség itt nem marketing,
            hanem az alap, amire minden munkánk épül.
          </p>
        </div>
      </section>

      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-20">
            {materialGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
              >
                <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">{group.icon}</span>
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl text-anthracite">
                      {group.category}
                    </h2>
                    <div className="w-10 h-[2px] bg-cta mt-2" />
                  </div>
                </motion.div>

                <motion.div
                  variants={stagger}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {group.brands.map((brand, bi) => (
                    <motion.div
                      key={brand.name}
                      variants={fadeUp}
                      custom={bi}
                      className="bg-white border border-anthracite/10 rounded-sm p-6 hover:border-cta/30 hover:shadow-sm transition-all relative overflow-hidden"
                    >
                      {brand.badge && (
                        <div className="absolute top-0 right-0 bg-cta text-white text-xs font-semibold px-3 py-1.5 rounded-bl-sm">
                          {brand.badge}
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="text-xs tracking-widest uppercase text-metal font-semibold mb-1">
                            {brand.brand}
                          </div>
                          <h3 className="font-semibold text-text-primary text-lg leading-tight">
                            {brand.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-text-muted text-sm leading-relaxed mb-4">{brand.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {brand.specs.map((spec) => (
                          <span
                            key={spec}
                            className="px-2.5 py-1 bg-off-white border border-anthracite/10 text-xs text-text-muted rounded-sm"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={brand.href}
                        className="inline-flex items-center gap-1.5 text-cta hover:text-cta-hover text-sm font-medium transition-colors"
                      >
                        Megnézem a szolgáltatást
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mt-20 bg-anthracite rounded-sm p-8 md:p-12 text-center"
          >
            <motion.p variants={fadeUp} className="section-label mb-3">
              Következő lépés
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-heading-light mb-4">
              Kérdése van az anyagokról?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-metal mb-8 max-w-xl mx-auto leading-relaxed">
              Helyszíni felmérésen személyesen mutatjuk meg, melyik anyag illik az Ön épületéhez
              és céljaihoz a legjobban.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
              >
                Ingyenes Helyszíni Felmérés
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projektek"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 hover:border-white/60 text-white font-medium rounded-sm transition-colors text-sm hover:bg-white/5"
              >
                Referenciák megtekintése
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
