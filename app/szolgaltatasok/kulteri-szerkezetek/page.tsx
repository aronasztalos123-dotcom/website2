import type { Metadata } from 'next';
import { ServicePageLayout } from '@/components/ServicePageLayout';

export const metadata: Metadata = {
  title: 'Kültéri Életterek & Teraszfedés Balaton | Virth Sándor',
  description:
    'Polikarbonát teraszfedés, Velux tetőablakok, VEKA könnyűszerkezetes házak, Thermowood burkolat. Balaton és Veszprém régió.',
};

const services = [
  {
    icon: '🌿',
    title: 'Polikarbonát teraszfedés',
    desc: 'Opál, víztiszta vagy színezett polikarbonát lapok: tökéletes UV- és hővédelem, hóterhelésre méretezve.',
  },
  {
    icon: '⛱️',
    title: 'Féltetők & árnyékolók',
    desc: 'Bejárat- és homlokzati féltetők, napvédő árnyékolók: stílusos és funkcionális megoldások.',
  },
  {
    icon: '🪵',
    title: 'Thermowood burkolat',
    desc: 'Hőkezelt fa homlokzati és teraszburkolat: tartós, vetemedésmentes, karbantartásigénye minimális.',
  },
  {
    icon: '🏡',
    title: 'WPC kerítés',
    desc: 'Fa-műanyag kompozit (WPC) kerítések: az igényes kert természetes megjelenéssel, tartós anyagból.',
  },
  {
    icon: '🪟',
    title: 'Velux tetőablakok',
    desc: 'Velux GGU/GGL és napelemes redőnnyel ellátott tetőablak beépítése: tetőtér bevilágítás és szellőztetés.',
  },
  {
    icon: '🏠',
    title: 'VEKA könnyűszerkezetes házak',
    desc: 'Magas szintű VEKA rendszerű könnyűszerkezetes hétvégi házak összeszerlése: kulcsrakész megoldás Balaton-parti telkekre.',
  },
];

const materials = [
  {
    name: 'Velux',
    desc: 'Tetőablakok, napelemes redőnyök és szúnyoghálók: kiváló tetővilágítás.',
    category: 'Tetőablak',
  },
  {
    name: 'VEKA',
    desc: 'Könnyűszerkezetes hétvégi házak, nyaralók moduláris összeszerlési rendszere.',
    category: 'Szerkezet',
  },
  {
    name: 'Thermowood',
    desc: 'Hőkezelt fa burkolat: nincs vetemedés, nincs rothadás, természetes megjelenés.',
    category: 'Burkolat',
  },
  {
    name: 'Polikarbonát',
    desc: 'Opál/víztiszta/tinted UV-álló polikarbonát lapok: teraszfedésre optimalizált rendszerek.',
    category: 'Teraszfedés',
  },
];

const faq = [
  {
    q: 'Milyen típusú polikarbonát lapot válasszak teraszhoz?',
    a: 'Az opál (tejfehér) lapok szórt, kellemes fényt adnak, melegedés nélkül. A víztiszta átengedi a természetes fényt, de UV-védelemmel kell párosítani. A bronz/szürke tintált lapok erős napsütésnél a legjobb hővédelmet adják. Választáshoz ajánlott a helyszín tájolását és a kívánt teraszhasználatot figyelembe venni.',
  },
  {
    q: 'Mi az a VEKA könnyűszerkezetes ház?',
    a: 'A VEKA könnyűszerkezetes hétvégi ház moduláris, gyárilag előre gyártott elemekből áll össze; az összeszerlés napok alatt elvégezhető, a helyszínen nincs szennyeződés. Tökéletes Balaton-parti telkekre, vendégháznak vagy nyaralónak. Az összeszerléshez ácsmesteri szaktudás szükséges a precíz illesztések miatt.',
  },
  {
    q: 'Miben különbözik a Thermowood a hagyományos fától?',
    a: 'A Thermowood (hőkezelt fa) 185-215°C-os hőkezelés alatt elveszíti nedvességtartalmát és a vetemedésre hajlamos cukorkomponenseit. Eredmény: nem vetemedik, nem rothad, nem igényel éves impregnálást. Élettartama hagyományos fa 3-5-szöröse kültéri körülmények között.',
  },
  {
    q: 'Milyen Velux típust érdemes választani?',
    a: 'Szellőztetési célra: nyílós billenő Velux GGL (fakeret) vagy GGU (műanyag, nedves helyekre). Napelemes redőnnyel ellátott típusok (GGL/GGU integra Solar) napjainkban a legkeresettebbek; az akkumulátor összegyűjti a nap energia, és este is működik a redőny. Szúnyoghálóval kombinálva a tetőtéri komfort maximálisan javul.',
  },
  {
    q: 'WPC kerítés vs. fa kerítés: melyiket érdemes választani?',
    a: 'A WPC (fa-műanyag kompozit) kerítés nem rohad, nem szürkül, nem igényel festést vagy pácolást, és egységes megjelenést tart évtizedeken át. Beruházási költsége magasabb, de 10-15 éves életcikluson számolva a karbantartásmentes megoldás gazdaságosabb.',
  },
  {
    q: 'Teraszfedésnél hóterhelésre méreteznek?',
    a: 'Igen. Magyarország II. szél- és I-II. hózóna terhelését vesszük alapul. A polikarbonát tartószerkezetet (alumínium sínrendszer vagy faváz) ezen terhelési értékekhez méretezzük, és a lapok vastagsága is ennek megfelelően kerül meghatározásra.',
  },
];

const gallery = [
  {
    label: 'Polikarbonát teraszfedés',
    sublabel: 'Kész terasz állapot',
    src: '/Picturesofwork/teraszpoli.jpg',
  },
  {
    label: 'Kültéri fapadló burkolat',
    sublabel: 'Thermowood teraszburkolat',
    src: '/Picturesofwork/kintifapadlo.jpg',
  },
  {
    label: 'Kültéri fatartó szerkezet',
    sublabel: 'Szerkezeti kialakítás',
    src: '/Picturesofwork/kintifatarto.jpg',
  },
  {
    label: 'Előtető kialakítás',
    sublabel: 'Bejárati féltetős megoldás',
    src: '/Picturesofwork/eloteto.jpg',
  },
  {
    label: 'Ablakbeépítés – Velux típus',
    sublabel: 'Tetőablak kivitelezés',
    src: '/Picturesofwork/ablakbeepites1.jpg',
  },
  {
    label: 'Ablakbeépítés folyamata',
    sublabel: 'Kerítés kialakítás',
    src: '/Picturesofwork/kerites.jpg',
  },
];

export default function KulteriSzerkezetekPage() {
  return (
    <ServicePageLayout
      badge="Kültéri életterek"
      title="Teraszok &"
      titleItalic="Könnyűszerkezetek"
      subtitle="Polikarbonát teraszfedés, Velux tetőablakok, VEKA hétvégi házak és Thermowood burkolat, Balaton-felvidéken és Veszprém megyében."
      services={services}
      materials={materials}
      faq={faq}
      gallery={gallery}
      seoKeywords={[
        'teraszfedés polikarbonát',
        'Velux beépítés',
        'VEKA hétvégi ház Balaton',
        'Thermowood burkolat',
        'WPC kerítés',
        'terasz fedés Veszprém',
        'könnyűszerkezetes ház összeszerelés',
        'napelemes Velux redőny',
      ]}
    />
  );
}
