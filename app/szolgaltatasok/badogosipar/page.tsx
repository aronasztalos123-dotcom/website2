import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Bádogosipar & Korcolt Lemezfedés Veszprém | Virth Sándor',
  description:
    'Korcolt lemezfedés, PREFA csatornarendszer, VMZINC fémfedések. Bádogosmunka Veszprém megye és Balaton régió.',
};

const services = [
  {
    icon: '🔩',
    title: 'Korcolt lemezfedés',
    desc: 'Állókorcos és fekvőkorcos lemezfedés kivitelezése: modern esztétika, rendkívüli élettartam.',
  },
  {
    icon: '🌧️',
    title: 'PREFA csatornarendszer',
    desc: 'PREFA alumínium ereszcsatorna telepítése: precíz lefolyó-tervezéssel, korrózióálló rendszerrel.',
  },
  {
    icon: '📏',
    title: 'Síklemezes fedés',
    desc: 'Lapostetők és teraszok síklemezes vízhatlan lezárása, PREFA és VMZINC anyagokkal.',
  },
  {
    icon: '🏠',
    title: 'Hullámlemezes megoldások',
    desc: 'Gazdasági épületek, melléképületek hullámlemezes fedése és burkolása.',
  },
  {
    icon: '🧱',
    title: 'Kémény- és falszegélyek',
    desc: 'Kémény körüli tömítések, falszegélylemezek kialakítása: a leggyakoribb beázási pont szakszerű kezelése.',
  },
  {
    icon: '🏔️',
    title: 'Kétvízorros falfedés',
    desc: 'Oromzati falfedés kétvízorros kialakítással: dekoratív és egyben vízhatlan megoldás homlokzatokon.',
  },
];

const materials = [
  {
    name: 'PREFA',
    desc: 'Tartós alumínium csatorna, lemez és kiegészítő rendszerek. Korrózióálló, 40+ év élettartam.',
    category: 'Alumínium rendszer',
  },
  {
    name: 'VMZINC',
    desc: 'Cink-titán lemezfedő rendszerek: letisztult, modern esztétika, rendkívüli időjárás-állóság.',
    category: 'Cink-titán',
  },
];

const faq = [
  {
    q: 'Mi az a korcolt lemezfedés, és miért előnyös?',
    a: 'A korcolt (korcos) lemezfedés során az acél, alumínium vagy cink-titán lemezeket speciális géppel korcolással kötik össze; nincs látható csavar, nincs átlyukasztás. Előnyök: rendkívüli vízzárás, minimális karbantartás, 40-60 éves élettartam, modern letisztult esztétika. Egyre keresettebb a premium lakóépületek és nyaralók körében.',
  },
  {
    q: 'Mi a különbség PREFA és VMZINC között?',
    a: 'A PREFA alumínium alapú rendszer: rendkívül könnyű, korrózióálló, sokszínű palettával. A VMZINC cink-titán alapú; természetes patinásodása egyedi, idővel szürke/kékes árnyalatot kap, igényes esztétikával. Mindkét anyag 40+ éves élettartamú; a választást az esztétikai elképzelések és a helyi klimatikus adottságok határozzák meg.',
  },
  {
    q: 'Mikor kell cserélni az ereszcsatornát?',
    a: 'Cserét indokol: a csatorna korrodált, lyukas vagy deformált; az összekötők folyamatosan szivárognak; a csatorna lejtése helytelen és pangó víz gyűlik. PREFA alumínium rendszerrel az újratelepítés 25-30 évre tünteti el a csatorna-problémákat.',
  },
  {
    q: 'Hogyan szüntetik meg a beázást a kémény körül?',
    a: 'A kémény körüli beázás leggyakoribb oka a hibás vagy elöregedett szegélylemez. Kivitelezés: régi anyag bontása, kémény előkészítése, tömítőszalag + tartós lemez szegélyrendszer kialakítása. PREFA anyaggal több évtizedes megoldást adunk.',
  },
  {
    q: 'Milyen hajlásszögre alkalmas a korcolt lemezfedés?',
    a: 'A korcolt lemezfedés 3-5 foktól alkalmazható, szemben a cseréppel, amelyhez minimum 14-22 fok szükséges. Alacsony hajlású lapostetős épületeken ez az egyetlen tartós megoldás.',
  },
  {
    q: 'PREFA csatornarendszer telepítése mennyi ideig tart?',
    a: 'Egy átlagos családi ház csatornázása (80-120 fm) általában 1-2 napig tart, beleértve az ereszcsatornát, a lefolyókat és a rögzítőrendszert. A precíz lejtés-tervezés az egyik legfontosabb lépés.',
  },
];

const gallery = [
  {
    label: 'Házburkoló lemezfedés – kész állapot',
    sublabel: 'Falburkolat kivitelezés',
    src: '/Picturesofwork/hazborito.jpg',
  },
  {
    label: 'Falszerkezet – lemezburkolat alapja',
    sublabel: 'Fémfedés előkészítés',
    src: '/Picturesofwork/falszerkezet.jpg',
  },
  {
    label: 'Sima tetőfelület – felülről',
    sublabel: 'Kész lemezfedés',
    src: '/Picturesofwork/simatetofelul.jpg',
  },
  {
    label: 'Fekete tetőfedés – kész állapot',
    sublabel: 'Befejezett munka',
    src: '/Picturesofwork/feketeteto.jpg',
  },
];

export default function BadogosiparPage() {
  return (
    <ServicePageLayout
      badge="Bádogosipar"
      title="Fémfedések &"
      titleItalic="Bádogosmunkák"
      subtitle="Korcolt lemezfedés, PREFA csatornarendszer, VMZINC fémfedések és kémény-szegélylemezek: precíziós bádogosmunka Veszprém és a Balaton régióban."
      services={services}
      materials={materials}
      faq={faq}
      gallery={gallery}
      seoKeywords={[
        'korcolt lemezfedés',
        'PREFA csatornarendszer telepítés Balaton',
        'kétvízorros falfedés',
        'VMZINC bádogos',
        'bádogos Veszprém',
        'ereszcsatorna telepítés',
        'lemezfedés ácsmester',
        'alumínium csatorna PREFA',
      ]}
    />
  );
}
