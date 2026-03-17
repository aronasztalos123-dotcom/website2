import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, Facebook, MapPin, ArrowRight } from 'lucide-react';

const serviceLinks = [
  { href: '/szolgaltatasok/acsmunka', label: 'Ácsmesterség & Tetőszerkezetek' },
  { href: '/szolgaltatasok/badogosipar', label: 'Bádogosipar & Fémfedések' },
  { href: '/szolgaltatasok/hoszigeteles', label: 'Hőszigetelés & Palacsere' },
  { href: '/szolgaltatasok/kulteri-szerkezetek', label: 'Kültéri Életterek' },
];

const pageLinks = [
  { href: '/anyagok', label: 'Minőségi Anyagok' },
  { href: '/projektek', label: 'Projekt Portfólió' },
  { href: '/rolunk', label: 'Rólunk & Partnereink' },
  { href: '/kapcsolat', label: 'Kapcsolat & Árajánlat' },
];

export function Footer() {
  return (
    <footer className="bg-anthracite text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image src="/logo.png" alt="Virth Sándor logo" fill className="object-contain" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm leading-tight">Virth Sándor</div>
                <div className="text-metal text-xs tracking-widest uppercase">
                  Ács · Állványozó · Bádogos
                </div>
              </div>
            </div>
            <p className="text-metal text-sm leading-relaxed mb-6">
              Kiváló tetőszerkezetek és fémfedések. Precíziós kivitelezés Bramac, PREFA és VMZINC
              anyagokkal, Veszprém megye és a Balaton régióban.
            </p>
            <div className="flex items-center gap-2 text-metal text-sm mb-3">
              <MapPin className="w-4 h-4 text-cta flex-shrink-0" />
              <span>Veszprém megye · Balaton-felvidék</span>
            </div>
            <a
              href="https://www.facebook.com/virthsandoracs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-metal hover:text-white transition-colors text-sm"
            >
              <Facebook className="w-4 h-4" />
              virthsandoracs
            </a>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-metal mb-5">
              Szolgáltatások
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-cta opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0 flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-metal mb-5">
              Oldalak
            </h3>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-cta opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0 flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-metal mb-5">
              Elérhetőség
            </h3>
            <div className="space-y-4">
              <a
                href="tel:+36709440231"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 bg-anthracite-light flex items-center justify-center rounded-sm flex-shrink-0 group-hover:bg-cta transition-colors">
                  <Phone className="w-3.5 h-3.5 text-metal group-hover:text-white" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">+36 70 944 0231</div>
                  <div className="text-metal text-xs">Hívjon most</div>
                </div>
              </a>
              <a
                href="mailto:virthsanya@gmail.com"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 bg-anthracite-light flex items-center justify-center rounded-sm flex-shrink-0 group-hover:bg-cta transition-colors">
                  <Mail className="w-3.5 h-3.5 text-metal group-hover:text-white" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">virthsanya@gmail.com</div>
                  <div className="text-metal text-xs">Email üzenet</div>
                </div>
              </a>
              <div className="pt-2">
                <p className="text-metal text-xs leading-relaxed">
                  A nappali munkaidőben kivitelezésen vagyunk, ezért minden megkeresésre
                  késő délután/estére visszatérünk.
                </p>
              </div>
              <Link
                href="/kapcsolat"
                className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 bg-cta hover:bg-cta-hover text-white text-sm font-medium rounded-sm transition-colors w-full justify-center"
              >
                Árajánlatot Kérek
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-metal text-xs">
            © {new Date().getFullYear()} Virth Sándor Ács- állványozó és bádogos. Minden jog
            fenntartva.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/kapcsolat" className="text-metal hover:text-white text-xs transition-colors">
              Adatvédelem
            </Link>
            <span className="text-metal/30">·</span>
            <p className="text-metal text-xs">
              Veszprém megye · Balaton régió
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
