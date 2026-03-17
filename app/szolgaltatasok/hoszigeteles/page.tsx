import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Hőszigetelés & Palacsere Veszprém | Virth Sándor',
  description:
    'Bachl PIR hőszigetelés, palatető teljes csere, kőzetgyapot padlásszigetelés és napelem-előkészítés. Veszprém megye és Balaton régió.',
};

const services = [
  {
    icon: '🧱',
    title: 'PIR táblás hőszigetelés',
    desc: 'Bachl PIR táblák beépítése: kiemelkedő R-érték minimális vastagsággal. A leghatékonyabb tetőszigeteléstechnikai megoldás.',
  },
  {
    icon: '🪨',
    title: 'Kőzetgyapot padlásszigetelés',
    desc: 'Padlástér kőzetgyapot szigetelése (általában 10-20 cm): kiváló hangszigetelő és tűzálló tulajdonságokkal.',
  },
  {
    icon: '♻️',
    title: 'Palacsere program',
    desc: 'Komplett palatető csere: bontás, szerkezeti megerősítés, új hőszigetelés és tartós cseréppel új fedés, egy kézből.',
  },
  {
    icon: '☀️',
    title: 'Napelem-előkészítés tetőre',
    desc: 'Tetőszerkezet statikai felkészítése napelem-rendszer fogadásához: rögzítési pontok, teherátadás, megerősítés.',
  },
];

const materials = [
  {
    name: 'Bachl PIR',
    desc: 'Polizocianurát merev habszigeteléstábla: 0,022 W/mK lambda-érték, vékony réteg, magas R-érték.',
    category: 'Hőszigetelés',
  },
  {
    name: 'Kőzetgyapot',
    desc: 'Kőzetgyapot ásványi gyapot: kiváló hangszigetelés, tűzállóság (A1 osztály), páraáteresztő.',
    category: 'Hőszigetelés',
  },
  {
    name: 'Bramac + Terrán',
    desc: 'Palacserénél az új cserépfedést minőségi Bramac vagy Terrán rendszerrel valósítjuk meg.',
    category: 'Új fedés',
  },
];

const faq = [
  {
    q: 'Mi a különbség PIR és kőzetgyapot szigetelés között?',
    a: 'A PIR (polizocianurát) merev hőszigeteléstábla: lambda értéke 0,022 W/mK; azonos vastagsággal kétszer jobb hőszigeteléssel rendelkezik, mint a kőzetgyapot. Ára magasabb, de kisebb vastagsággal eléri a szükséges U-értéket, tökéletes korlátolt szerkezeti magasság esetén. A kőzetgyapot olcsóbb, páraáteresztőbb, tűzálló (A1) és kiváló hangszigetelő.',
  },
  {
    q: 'Miért szükséges megerősíteni a szerkezetet palacsere előtt?',
    a: 'Az azbesztpala súlya kb. 12-15 kg/m², míg egy minőségi betoncserép (Bramac, Terrán) 42-48 kg/m². Ez 3-4-szeres terhelésnövekedést jelent; az eredeti szerkezet ezt jellemzően nem bírja el megerősítés nélkül. A palacsere program magában foglalja a statikai diagnosztikát és a szükséges megerősítési munkálatokat.',
  },
  {
    q: 'Mennyi ideig tart a palacsere program?',
    a: 'Egy átlagos (100-150 m²-es) palatető esetén: bontás 1-2 nap, szerkezeti megerősítés 2-3 nap, hőszigetelés + fóliázás 1-2 nap, cserépfedés 3-5 nap. Összesen 8-12 munkanapos projekt, időjárásfüggően.',
  },
  {
    q: 'Milyen megtérülése van a PIR hőszigetelésnek?',
    a: 'A tetőn keresztüli hőveszteség az épület összes hőveszteségének 25-35%-a. Bachl PIR U=0,15 W/m²K értékre javítva a tetőt, egy átlagos ház esetén 30-40% fűtési megtakarítás elérhető. A beruházás jellemzően 5-8 év alatt megtérül az energiaárak jelenlegi szintjén.',
  },
  {
    q: 'Kell-e engedély palacseréhez?',
    a: 'A meglévő tető anyagának (pala → cserép) cseréjéhez, különösen ha a héjazat típusa megváltozik, jellemzően egyszerű bejelentés szükséges. Szerkezeti módosítások esetén statikus szakvélemény is kellhet. Minden esetben tájékoztatjuk a megrendelőt az aktuális helyi hatóság követelményeiről.',
  },
  {
    q: 'Hogyan készíti elő a tetőt napelemek fogadásához?',
    a: 'A folyamat: statikai felmérés a tervezett panelterheléshez (15-25 kg/m²); gerendák és szarufák megerősítése szükség esetén; rögzítési pontok acélperemekkel előkészítése; páraáteresztő fólia és légrés újratervezése. Az elvégzett előkészítés lehetővé teszi, hogy a napelem-szerelők biztonságosan dolgozhassanak.',
  },
];

const gallery = [
  {
    label: 'Hőszigetelés beépítése',
    sublabel: 'PIR/kőzetgyapot rétegrend',
    src: '/Picturesofwork/szigeteles.jpg',
  },
  {
    label: 'Napelem-előkészítés – tető',
    sublabel: 'Rögzítési pont kialakítás',
    src: '/Picturesofwork/napelem.jpg',
  },
  {
    label: 'Padlástér kialakítás',
    sublabel: 'Szigetelés és felkészítés',
    src: '/Picturesofwork/padlasterkialakitas.jpg',
  },
  {
    label: 'Tetőfelújítás folyamata',
    sublabel: 'Palacsere munka közben',
    src: '/Picturesofwork/folyamat.jpg',
  },
  {
    label: 'Lécelés – rétegrend kialakítás',
    sublabel: 'Cserép alap előkészítés',
    src: '/Picturesofwork/folyamtleces2.jpg',
  },
];

export default function HoszigetelésPage() {
  return (
    <ServicePageLayout
      badge="Hőszigetelés"
      title="Energiahatékony"
      titleItalic="Tetőmegoldások"
      subtitle="PIR hőszigetelés, palatető teljes csere és napelem-előkészítés: Bachl, Bramac anyagokkal, komplex kivitelezéssel Veszprém és a Balaton régióban."
      services={services}
      materials={materials}
      faq={faq}
      gallery={gallery}
      seoKeywords={[
        'palacsere program',
        'PIR tábla hőszigetelés',
        'hőszigetelés Veszprém',
        'palatető csere',
        'Bachl PIR beépítés',
        'napelem előkészítés tető',
        'kőzetgyapot padlásszigetelés',
        'palatető megerősítés',
      ]}
    />
  );
}
