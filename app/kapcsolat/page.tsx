'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Facebook, ChevronRight, Check, ArrowLeft, Send, Home } from 'lucide-react';

/* ── Validation schema ── */
const schema = z.object({
  serviceType: z.string().min(1, 'Kérem válasszon szolgáltatástípust'),
  location: z.string().min(2, 'Kérem adja meg a helyszínt'),
  propertyType: z.string().min(1, 'Kérem válasszon ingatlan típust'),
  hasPlans: z.enum(['igen', 'nem']),
  startTime: z.string().min(1, 'Kérem válasszon időpontot'),
  materials: z.array(z.string()),
  name: z.string().min(2, 'Kérem adja meg nevét'),
  phone: z.string().min(8, 'Érvényes telefonszámot adjon meg'),
  email: z.string().email('Érvényes email-t adjon meg').or(z.literal('')),
  message: z.string(),
  privacy: z.literal(true, {
    errorMap: () => ({ message: 'Az adatkezelési tájékoztató elfogadása kötelező' }),
  }),
});

type FormData = z.infer<typeof schema>;

const serviceTypes = [
  { value: 'uj-tetoszerk', label: 'Új tetőszerkezet', icon: '🏗️' },
  { value: 'teto-javitas', label: 'Meglévő tető javítása / palacsere', icon: '🔧' },
  { value: 'badogos', label: 'Bádogosmunka / lemezfedés', icon: '🔩' },
  { value: 'hoszigeteles', label: 'Hőszigetelés', icon: '🧱' },
  { value: 'terasz', label: 'Terasz / kültéri szerkezet', icon: '🌿' },
  { value: 'veka-haz', label: 'VEKA ház összeszerelés', icon: '🏠' },
  { value: 'egyeb', label: 'Egyéb', icon: '📋' },
];

const materialOptions = [
  'Bramac', 'PREFA', 'VMZINC', 'Bachl PIR', 'Velux', 'VEKA', 'Nem tudom',
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function KapcsolatPage() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      materials: [],
      hasPlans: 'nem',
    },
  });

  const selectedService = watch('serviceType');

  const goNext = async () => {
    let valid = false;
    if (step === 1) valid = await trigger('serviceType');
    if (step === 2) valid = await trigger(['location', 'propertyType', 'startTime']);
    if (valid || step === 2) {
      setDirection(1);
      setStep((s) => Math.min(s + 1, 3));
    }
  };

  const goPrev = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  const toggleMaterial = (mat: string) => {
    const next = selectedMaterials.includes(mat)
      ? selectedMaterials.filter((m) => m !== mat)
      : [...selectedMaterials, mat];
    setSelectedMaterials(next);
    setValue('materials', next);
  };

  const onSubmit = (_data: FormData) => {
    // All fields are validated before this fires; show success screen
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-anthracite py-16 md:py-24 border-b border-metal/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="section-label mb-3">Kapcsolat</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Árajánlatkérés &{' '}
            <span className="italic text-metal-light">Kapcsolatfelvétel</span>
          </h1>
          <div className="divider-cta mb-5" />
          <p className="text-metal text-lg max-w-xl leading-relaxed">
            Töltse ki az alábbi diagnosztikai űrlapot, és munkanap végén személyesen visszahívjuk.
          </p>
        </div>
      </section>

      <section className="bg-off-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* ── FORM (2/3 width) ── */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-anthracite rounded-sm overflow-hidden"
                >
                  {/* Top accent bar */}
                  <div className="h-1 bg-gradient-to-r from-cta via-cta-light to-cta" />

                  <div className="p-8 sm:p-12 text-center">
                    {/* Animated checkmark */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
                      className="w-20 h-20 bg-cta/15 border border-cta/30 rounded-full flex items-center justify-center mx-auto mb-8"
                    >
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <Check className="w-9 h-9 text-cta" strokeWidth={2.5} />
                      </motion.div>
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 }}
                      className="font-serif text-3xl text-white mb-3"
                    >
                      Köszönjük megkeresését!
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 }}
                      className="text-metal-light text-lg mb-2 leading-relaxed"
                    >
                      Hamarosan felvesszük Önnel a kapcsolatot.
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.55 }}
                      className="text-metal text-sm leading-relaxed mb-10 max-w-sm mx-auto"
                    >
                      Nappali munkaidőben kivitelezésen vagyunk, ezért minden megkeresésre
                      késő délután vagy estére visszatérünk.
                    </motion.p>

                    {/* Contact card */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="inline-flex flex-col items-center gap-1 px-8 py-4 bg-anthracite-light border border-metal/20 rounded-sm mb-8"
                    >
                      <span className="text-xs tracking-widest uppercase text-metal font-semibold">
                        Virth Sándor
                      </span>
                      <a
                        href="tel:+36709440231"
                        className="text-white font-semibold text-lg hover:text-metal-light transition-colors flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4 text-cta" />
                        +36 70 944 0231
                      </a>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="flex flex-col sm:flex-row gap-3 justify-center"
                    >
                      <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm"
                      >
                        <Home className="w-4 h-4" />
                        Vissza a főoldalra
                      </Link>
                      <Link
                        href="/projektek"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-metal/30 hover:border-metal/60 text-metal hover:text-white rounded-sm transition-colors text-sm"
                      >
                        Referenciáink megtekintése
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-white border border-anthracite/10 rounded-sm overflow-hidden shadow-sm">
                  {/* Progress bar */}
                  <div className="bg-anthracite p-5 sm:p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                          <div
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                              s < step
                                ? 'bg-cta text-white'
                                : s === step
                                ? 'bg-white text-anthracite'
                                : 'bg-anthracite-light text-metal border border-metal/30'
                            }`}
                          >
                            {s < step ? <Check className="w-3.5 h-3.5" /> : s}
                          </div>
                          {s < 3 && (
                            <div
                              className={`h-px w-8 sm:w-16 transition-all ${
                                s < step ? 'bg-cta' : 'bg-metal/30'
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    <h2 className="text-white font-semibold text-lg">
                      {step === 1 && 'Milyen munkára van szüksége?'}
                      {step === 2 && 'A projekt részletei'}
                      {step === 3 && 'Elérhetőségei'}
                    </h2>
                    <p className="text-metal text-sm mt-1">
                      {step}/3. lépés
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="p-5 sm:p-8">
                    <AnimatePresence mode="wait" custom={direction}>
                      {/* ── STEP 1 ── */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="form-step"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {serviceTypes.map((st) => (
                              <label
                                key={st.value}
                                className={`flex items-center gap-3 p-4 border-2 rounded-sm cursor-pointer transition-all ${
                                  selectedService === st.value
                                    ? 'border-cta bg-cta/5'
                                    : 'border-anthracite/10 hover:border-anthracite/25'
                                }`}
                              >
                                <input
                                  type="radio"
                                  value={st.value}
                                  {...register('serviceType')}
                                  className="sr-only"
                                />
                                <span className="text-2xl flex-shrink-0">{st.icon}</span>
                                <span className="text-sm font-medium text-text-primary">
                                  {st.label}
                                </span>
                                {selectedService === st.value && (
                                  <Check className="w-4 h-4 text-cta ml-auto flex-shrink-0" />
                                )}
                              </label>
                            ))}
                          </div>
                          {errors.serviceType && (
                            <p className="text-red-500 text-xs mt-2">
                              {errors.serviceType.message}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* ── STEP 2 ── */}
                      {step === 2 && (
                        <motion.div
                          key="step2"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="form-step space-y-5"
                        >
                          {/* Location */}
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">
                              Helyszín (város/község) *
                            </label>
                            <input
                              type="text"
                              placeholder="pl. Balatonkenese, Herend, Veszprém…"
                              {...register('location')}
                              className={`w-full px-4 py-3 border rounded-sm text-sm text-text-primary bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30 transition-all ${
                                errors.location ? 'border-red-400' : 'border-anthracite/20'
                              }`}
                            />
                            {errors.location && (
                              <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>
                            )}
                          </div>

                          {/* Property type */}
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">
                              Ingatlan típusa *
                            </label>
                            <select
                              {...register('propertyType')}
                              className={`w-full px-4 py-3 border rounded-sm text-sm text-text-primary bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30 transition-all ${
                                errors.propertyType ? 'border-red-400' : 'border-anthracite/20'
                              }`}
                            >
                              <option value="">Válasszon…</option>
                              <option value="csaladi-haz">Családi ház</option>
                              <option value="nyaralo">Nyaraló</option>
                              <option value="tarsashaz">Társasház</option>
                              <option value="egyeb">Egyéb</option>
                            </select>
                          </div>

                          {/* Has plans */}
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">
                              Van-e már tervrajza?
                            </label>
                            <div className="flex gap-3">
                              {(['igen', 'nem'] as const).map((val) => (
                                <label
                                  key={val}
                                  className={`flex items-center gap-2 px-5 py-2.5 border-2 rounded-sm cursor-pointer transition-all text-sm font-medium ${
                                    watch('hasPlans') === val
                                      ? 'border-cta bg-cta/5 text-cta'
                                      : 'border-anthracite/15 text-text-muted hover:border-anthracite/30'
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    value={val}
                                    {...register('hasPlans')}
                                    className="sr-only"
                                  />
                                  {val === 'igen' ? 'Igen' : 'Nem'}
                                </label>
                              ))}
                            </div>
                          </div>

                          {/* Start time */}
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">
                              Mikor szeretné elkezdeni? *
                            </label>
                            <select
                              {...register('startTime')}
                              className="w-full px-4 py-3 border border-anthracite/20 rounded-sm text-sm text-text-primary bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30"
                            >
                              <option value="">Válasszon…</option>
                              <option value="asap">Minél hamarabb</option>
                              <option value="1ho">1 hónapon belül</option>
                              <option value="3ho">3 hónapon belül</option>
                              <option value="tajekozodas">Csak tájékozódom</option>
                            </select>
                          </div>

                          {/* Materials */}
                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-2">
                              Érdekli valamelyik minőségi anyag?
                            </label>
                            <div className="flex flex-wrap gap-2">
                              {materialOptions.map((mat) => (
                                <button
                                  key={mat}
                                  type="button"
                                  onClick={() => toggleMaterial(mat)}
                                  className={`px-3.5 py-2 text-sm border-2 rounded-sm font-medium transition-all ${
                                    selectedMaterials.includes(mat)
                                      ? 'border-cta bg-cta/10 text-cta'
                                      : 'border-anthracite/15 text-text-muted hover:border-anthracite/30'
                                  }`}
                                >
                                  {mat}
                                </button>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ── STEP 3 ── */}
                      {step === 3 && (
                        <motion.div
                          key="step3"
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="form-step space-y-5"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label className="block text-sm font-medium text-text-primary mb-1.5">
                                Teljes neve *
                              </label>
                              <input
                                type="text"
                                placeholder="Pl. Kovács János"
                                {...register('name')}
                                className={`w-full px-4 py-3 border rounded-sm text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30 ${
                                  errors.name ? 'border-red-400' : 'border-anthracite/20'
                                }`}
                              />
                              {errors.name && (
                                <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                              )}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-text-primary mb-1.5">
                                Telefonszám *
                              </label>
                              <input
                                type="tel"
                                placeholder="+36 30 xxx xxxx"
                                {...register('phone')}
                                className={`w-full px-4 py-3 border rounded-sm text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30 ${
                                  errors.phone ? 'border-red-400' : 'border-anthracite/20'
                                }`}
                              />
                              {errors.phone && (
                                <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">
                              Email cím
                            </label>
                            <input
                              type="email"
                              placeholder="pelda@email.com"
                              {...register('email')}
                              className="w-full px-4 py-3 border border-anthracite/20 rounded-sm text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-text-primary mb-1.5">
                              Megjegyzés / Részletek
                            </label>
                            <textarea
                              rows={4}
                              placeholder="Írja le röviden, mire van szüksége…"
                              {...register('message')}
                              className="w-full px-4 py-3 border border-anthracite/20 rounded-sm text-sm bg-off-white focus:outline-none focus:ring-2 focus:ring-cta/30 resize-none"
                            />
                          </div>

                          <div>
                            <label className="flex items-start gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                {...register('privacy')}
                                className="mt-0.5 w-4 h-4 accent-cta flex-shrink-0"
                              />
                              <span className="text-sm text-text-muted leading-relaxed">
                                Elfogadom az{' '}
                                <a href="#" className="text-cta underline">
                                  adatkezelési tájékoztatót
                                </a>{' '}
                                és hozzájárulok adataim kezeléséhez az árajánlatkérés céljából. *
                              </span>
                            </label>
                            {errors.privacy && (
                              <p className="text-red-500 text-xs mt-1">{errors.privacy.message}</p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Nav buttons */}
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-anthracite/10">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={goPrev}
                          className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors font-medium"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Vissza
                        </button>
                      ) : (
                        <div />
                      )}

                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm"
                        >
                          Következő
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-7 py-3 bg-cta hover:bg-cta-hover text-white font-medium rounded-sm transition-colors text-sm shadow-lg shadow-cta/20"
                        >
                          Ajánlatkérés Elküldése
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* ── SIDEBAR contact info ── */}
            <div className="space-y-6">
              <div className="bg-anthracite rounded-sm p-6">
                <h3 className="font-serif text-xl text-white mb-5">Közvetlen elérhetőség</h3>
                <div className="space-y-4">
                  <a href="tel:+36709440231" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 bg-cta/20 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-cta transition-colors">
                      <Phone className="w-4 h-4 text-cta group-hover:text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">+36 70 944 0231</div>
                      <div className="text-metal text-xs">Telefon / Visszahívás</div>
                    </div>
                  </a>
                  <a href="mailto:virthsanya@gmail.com" className="flex items-start gap-3 group">
                    <div className="w-9 h-9 bg-cta/20 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-cta transition-colors">
                      <Mail className="w-4 h-4 text-cta group-hover:text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">virthsanya@gmail.com</div>
                      <div className="text-metal text-xs">Email</div>
                    </div>
                  </a>
                  <a
                    href="https://www.facebook.com/virthsandoracs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-9 h-9 bg-cta/20 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-cta transition-colors">
                      <Facebook className="w-4 h-4 text-cta group-hover:text-white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">virthsandoracs</div>
                      <div className="text-metal text-xs">Facebook</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Working hours note */}
              <div className="border border-metal/20 rounded-sm p-5 bg-white">
                <div className="text-xs tracking-widest uppercase text-metal font-semibold mb-3">
                  Fontos tudnivaló
                </div>
                <p className="text-text-muted text-sm leading-relaxed">
                  A nappali munkaidőben kivitelezésen vagyunk, ezért minden megkeresésre{' '}
                  <strong className="text-text-primary">késő délután/estére visszatérünk</strong>.
                  Az árajánlatkérő űrlap 24 órában elérhető.
                </p>
              </div>

              {/* Service area */}
              <div className="bg-off-white border border-anthracite/10 rounded-sm p-5">
                <div className="text-xs tracking-widest uppercase text-metal font-semibold mb-3">
                  Munkavégzési terület
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Veszprém',
                    'Kádárta',
                    'Herend',
                    'Márkó',
                    'Papkeszi',
                    'Vilonya',
                    'Balatonkenese',
                    'Balaton-felvidék',
                  ].map((place) => (
                    <span
                      key={place}
                      className="px-2.5 py-1 bg-anthracite/8 text-text-muted text-xs rounded-sm border border-anthracite/10"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
