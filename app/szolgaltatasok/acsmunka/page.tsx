import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Ácsmesterség & Tetőszerkezetek Veszprém | Virth Sándor',
  description:
    'Kiváló ácsmunkák: új tetőszerkezetek, BSH ragasztott fatartók, statikai diagnosztika és tetőfelújítás. Bramac, Terrán, Creaton. Veszprém megye és Balaton régió.',
};

const services = [
  {
    icon: '🏗️',
    title: 'Új tetőszerkezetek',
    desc: 'Teljes tetőszerkezet tervezés és kivitelezés: alaplemezektől a szarufákig, statikailag helyes rétegrenddel.',
  },
  {
    icon: '🪵',
    title: 'BSH ragasztott fatartók',
    desc: 'Ragasztott lamellás (BSH) fatartók beépítése: kiváló teherbírás, minimális gerendamagasság, precíz méretezés.',
  },
  {
    icon: '🔍',
    title: 'Tetőjavítás & diagnosztika',
    desc: 'Meglévő szerkezetek teljes körű vizsgálata, helytelen rétegrendek feltárása és statikailag helyes korrekciója.',
  },
  {
    icon: '📐',
    title: 'Tetősík kiegyenlítés',
    desc: 'Görbült vagy megrogyott tetőfelületek korrekciója utólagos alátámasztással és gerendacserével.',
  },
  {
    icon: '🧠',
    title: 'Szelemen megerősítés',
    desc: 'Lógó szelemenek visszatámasztása és megerősítése, különösen régi pala- vagy cseréptető cseréje előtt kritikus.',
  },
  {
    icon: '💨',
    title: 'Szellőzőrendszerek',
    desc: 'Megfelelő páraáteresztő fólia és légrés kialakítása: megakadályozza a szarufák rothadását és a páracsapódást.',
  },
];

const materials = [
  {
    name: 'Bramac Reviva Novo',
    desc: 'Minőségi betoncserép, antracit és más modern árnyalatokban. Kivételes időjárás-állóság.',
    category: 'Tetőcserép',
  },
  {
    name: 'Bramac Novo',
    desc: 'Klasszikus Bramac betoncserép: széles választék, kiváló minőségbiztosítás.',
    category: 'Tetőcserép',
  },
  {
    name: 'Terrán Synus',
    desc: 'Modern, lapos profilú betoncserép: letisztult esztétika, hullámlemezhez is illő megjelenés.',
    category: 'Tetőcserép',
  },
  {
    name: 'Terrán Zenit',
    desc: 'Hagyományos profilú, tartós betoncserép: széles szín- és variációs palettával.',
    category: 'Tetőcserép',
  },
  {
    name: 'Creaton + Quattro fólia',
    desc: 'Égetett agyagcserép Creaton Quattro diffúziós fóliarendszerrel: különösen alacsony hajlásszögű tetőkön.',
    category: 'Kombinált rendszer',
  },
];

const faq = [
  {
    q: 'Mikor szükséges a tetőszerkezet megerősítése?',
    a: 'A tetőszerkezet megerősítése szükséges, ha: a gerendák görbülnek vagy megrogynak, a tető szelemene lóg, napelemeket terveznek felszerelni, vagy ha régi palatetőt kell cserélni, mivel az új cserepek 40-60%-kal nehezebben terhelik a szerkezetet a paláknál.',
  },
  {
    q: 'Mi az a BSH tartó, és mikor érdemes alkalmazni?',
    a: 'A BSH (Brettschichtholz, ragasztott lamellás fa) tartó rétegelt, ragasztott fatartó, amely a szál irányát váltakoztatva épül fel. Eredménye: minimális gerendamagasság nagy fesztávon, megbízható statikai teljesítmény, minimális fahibák. Különösen hasznos kinyílt tereket fedő, nagy fesztávú tetőknél.',
  },
  {
    q: 'Hogyan zajlik a statikai diagnosztika?',
    a: 'Helyszíni felmérés során végigvizsgáljuk a teljes szerkezetet: gerendákat, szarufákat, szelemeneket, szélmezőket és csomópontokat. Felmérjük a jelenlegi terhelési állapotot, és meghatározzuk a szükséges megerősítési vagy cserepontokat, minden esetben írásos lelettel.',
  },
  {
    q: 'Alacsony hajlású tetőre melyik cseréprendszer alkalmas?',
    a: 'Alacsony hajlásszögű (14-22 fokos) tetőkre különösen a Creaton égetett agyagcserép alkalmas Quattro diffúziós fóliarendszerrel kombinálva. A fóliarendszer extra vízhatlanságot biztosít ott, ahol a hagyományos rétegrend már nem elégséges. Terrán Synus szintén megfelel 17 fok felett.',
  },
  {
    q: 'Mire kell figyelni napelem-előkészítésnél?',
    a: 'Napelemek tervezésekor a tetőszerkezetet a panel-modulok súlyára kell méretezni (tipikusan +15-25 kg/m²). Az aktuális gerendázat és szarufa-osztás ellenőrzése, szükség esetén megerősítés, és a megfelelő rögzítési pontok előkészítése szükséges már a tetőfedés előtt.',
  },
  {
    q: 'Milyen jótállással végzik a munkát?',
    a: 'Az elvégzett ácsmunkákra 2-5 év vállalkozói garanciát biztosítunk a szerkezetre, a gyártói anyaggaranciákon felül (Bramac: 30 év, Terrán: 30 év, Creaton: 30 év).',
  },
];

const gallery = [
  {
    label: 'Tetőszerkezet – gerendázat és szarufák',
    sublabel: 'Kész szerkezeti állapot',
    src: '/Picturesofwork/szerkezet.jpg',
  },
  {
    label: 'Lécelés folyamata',
    sublabel: 'Rétegrend kialakítás',
    src: '/Picturesofwork/lecezes.jpg',
  },
  {
    label: 'Cserépes fedés folyamata',
    src: '/Picturesofwork/folyamatcserepes.jpg',
  },
  {
    label: 'Tetőfelújítás – átló felülről',
    sublabel: 'Munka közben',
    src: '/Picturesofwork/tetoatlofelulrol.jpg',
  },
  {
    label: 'Korhadt fa feltárása – felújítás előtt',
    src: '/Picturesofwork/felujitaskorhadtfa.jpg',
  },
  {
    label: 'Kész tetőfelület felülről',
    sublabel: 'Befejezett állapot',
    src: '/Picturesofwork/tetofelul.jpg',
  },
];

export default function AcsmunkaPage() {
  return (
    <ServicePageLayout
      badge="Ácsmesterség"
      title="Tetőszerkezetek &"
      titleItalic="Ácsmunkák"
      subtitle="Új tetőszerkezetek, BSH ragasztott fatartók, statikai diagnosztika és komplett tetőfelújítás: Bramac, Terrán és Creaton anyagokkal Veszprém vármegyében."
      services={services}
      materials={materials}
      faq={faq}
      gallery={gallery}
      seoKeywords={[
        'tetőszerkezet megerősítése',
        'BSH tartó beépítés',
        'lógó szelemen visszatámasztás',
        'alacsony hajlásszögű tető',
        'ácsmester Veszprém',
        'Bramac cserép beépítés',
        'Terrán Zenit kivitelező',
        'tetőszerkezet diagnosztika',
      ]}
    />
  );
}
