'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin, Tag } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Komplett tetőfelújítás Terrán Zenit cseréppel',
    location: 'Balatonkenese',
    type: 'Ácsmunka',
    material: 'Terrán Zenit + BSH tartók',
    year: '2024',
    tags: ['Ácsmunka', 'Balatonkenese'],
    desc: 'Teljes tetőszerkezet felújítás BSH ragasztott tartókkal és Terrán Zenit minőségi cseréppel. Az eredeti szerkezet statikai megerősítése után új rétegrend kialakítása.',
    beforeSrc: '/Picturesofwork/felujitaskorhadtfa.jpg',
    afterSrc: '/Picturesofwork/tetofelujitas.jpg',
  },
  {
    id: 2,
    title: 'Bramac Reviva Novo beépítés BSH tartókkal',
    location: 'Kádárta',
    type: 'Ácsmunka',
    material: 'Bramac Reviva Novo',
    year: '2024',
    tags: ['Ácsmunka', 'Veszprém megye'],
    desc: 'Új tetőszerkezet Bramac Reviva Novo kiváló cseréppel és BSH (ragasztott fatartó) szerkezettel. Napelem-előkészítés beépítve.',
    beforeSrc: '/Picturesofwork/szerkezet.jpg',
    afterSrc: '/Picturesofwork/tetofelul.jpg',
  },
  {
    id: 3,
    title: 'PREFA csatornarendszer és korcolt lemezfedés',
    location: 'Herend',
    type: 'Bádogosipar',
    material: 'PREFA · Korcolt lemez',
    year: '2023',
    tags: ['Bádogosipar', 'Veszprém megye'],
    desc: 'Komplett PREFA csatornarendszer telepítése és korcolt lemezfedés készítése. Kémény- és falszegélyek kialakítása.',
    beforeSrc: '/Picturesofwork/falszerkezet.jpg',
    afterSrc: '/Picturesofwork/hazborito.jpg',
  },
  {
    id: 4,
    title: 'Bachl PIR hőszigetelés + palacsere',
    location: 'Márkó',
    type: 'Hőszigetelés',
    material: 'Bachl PIR + Bramac',
    year: '2023',
    tags: ['Hőszigetelés', 'Veszprém megye'],
    desc: 'Elöregedett palatető teljes cseréje: bontás, szerkezeti megerősítés, Bachl PIR hőszigetelés beépítése, majd új Bramac cserép fedés.',
    beforeSrc: '/Picturesofwork/szigeteles.jpg',
    afterSrc: '/Picturesofwork/tetofelujitas2.jpg',
  },
  {
    id: 5,
    title: 'Polikarbonát teraszfedés + Thermowood burkolat',
    location: 'Vilonya',
    type: 'Kültéri',
    material: 'Polikarbonát + Thermowood',
    year: '2024',
    tags: ['Kültéri', 'Veszprém megye'],
    desc: 'Meglévő terasz fedése opál polikarbonát lapokkal, Thermowood homlokzati burkolat kialakítása. Árnyékolástechnikával kombinálva.',
    beforeSrc: '/Picturesofwork/kintifatarto.jpg',
    afterSrc: '/Picturesofwork/teraszpoli.jpg',
  },
  {
    id: 6,
    title: 'VEKA könnyűszerkezetes ház összeszerelés',
    location: 'Balatonkenese',
    type: 'Kültéri',
    material: 'VEKA rendszer',
    year: '2024',
    tags: ['Kültéri', 'Balatonkenese'],
    desc: 'Magas szintű VEKA könnyűszerkezetes hétvégi ház összeszerlése vízparti telken. Komplett kulcsrakész megoldás alapoktól a tetőig.',
    beforeSrc: '/Picturesofwork/kintifapadlo.jpg',
    afterSrc: '/Picturesofwork/eloteto.jpg',
  },
];

const allTags = ['Összes', 'Ácsmunka', 'Bádogosipar', 'Hőszigetelés', 'Kültéri', 'Balatonkenese', 'Veszprém megye'];

const typeColors: Record<string, string> = {
  'Ácsmunka': 'bg-blue-900/80 text-blue-200',
  'Bádogosipar': 'bg-slate-700/80 text-slate-200',
  'Hőszigetelés': 'bg-amber-900/80 text-amber-200',
  'Kültéri': 'bg-green-900/80 text-green-200',
};

function ProjectCard({
  project,
  showAfter,
  onToggle,
}: {
  project: typeof projects[0];
  showAfter: boolean;
  onToggle: () => void;
}) {
  const currentSrc = showAfter ? project.afterSrc : project.beforeSrc;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -3 }}
      className="bg-white border border-anthracite/10 rounded-sm overflow-hidden shadow-sm hover:shadow-lg hover:shadow-anthracite/10 transition-shadow"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden group">
        <Image
          src={currentSrc}
          alt={`${project.title} – ${showAfter ? 'utána' : 'előtte'}`}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Before/After toggle */}
        <div className="absolute top-3 right-3 flex rounded-sm overflow-hidden text-xs shadow-lg">
          <button
            onClick={onToggle}
            className={`px-2.5 py-1.5 backdrop-blur-sm transition-colors ${
              !showAfter
                ? 'bg-cta text-white'
                : 'bg-black/50 text-white/80 hover:bg-black/70'
            }`}
          >
            Előtte
          </button>
          <button
            onClick={onToggle}
            className={`px-2.5 py-1.5 backdrop-blur-sm transition-colors ${
              showAfter
                ? 'bg-cta text-white'
                : 'bg-black/50 text-white/80 hover:bg-black/70'
            }`}
          >
            Utána
          </button>
        </div>

        {/* Type badge */}
        <span
          className={`absolute bottom-3 left-3 text-xs font-medium px-2.5 py-1 rounded-sm backdrop-blur-sm ${
            typeColors[project.type] || 'bg-anthracite/80 text-white'
          }`}
        >
          {project.type}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-3.5 h-3.5 text-cta flex-shrink-0" />
          <span className="text-xs text-text-muted font-medium">{project.location}</span>
          <span className="text-metal/30 mx-1">·</span>
          <span className="text-xs text-text-muted">{project.year}</span>
        </div>
        <h3 className="font-semibold text-text-primary text-base leading-snug mb-2">
          {project.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-3 line-clamp-2">
          {project.desc}
        </p>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Tag className="w-3 h-3 text-metal flex-shrink-0" />
          <span className="text-xs text-metal">{project.material}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjektekPage() {
  const [activeFilter, setActiveFilter] = useState('Összes');
  const [afterStates, setAfterStates] = useState<Record<number, boolean>>({});

  const filtered =
    activeFilter === 'Összes'
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  const toggleAfter = (id: number) => {
    setAfterStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-anthracite py-16 md:py-24 border-b border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-3">Portfólió</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Projekt{' '}
            <span className="italic text-metal-light">Referenciák</span>
          </h1>
          <div className="divider-cta mb-5" />
          <p className="text-metal text-lg max-w-xl leading-relaxed">
            Elvégzett munkáink Veszprém vármegyéből és a Balaton régióból. Minden projekt
            előtti és utáni állapottal dokumentálva.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="bg-off-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-2 text-sm font-medium rounded-sm border transition-all ${
                  activeFilter === tag
                    ? 'bg-anthracite text-white border-anthracite'
                    : 'bg-white text-text-muted border-anthracite/15 hover:border-anthracite/30'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  showAfter={afterStates[project.id] || false}
                  onToggle={() => toggleAfter(project.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* CTA */}
          <div className="text-center mt-16 py-12 border-t border-anthracite/10">
            <p className="text-text-muted mb-6">
              Szeretne hasonló munkát elvégeztetni? Kérjen ingyenes helyszíni felmérést!
            </p>
            <Link
              href="/kapcsolat"
              className="inline-flex items-center gap-2 px-7 py-4 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
            >
              Ingyenes Felmérés Kérése
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
