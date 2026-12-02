import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Home,
  Printer,
  RefreshCw,
  Search,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { ILLUSTRATIONS } from '../constants/assets';
import {
  CASA_ATTIVA_ZONES,
  OFFICIAL_NUTRITION_LINKS,
  SOCIALIADI_ACTIVITIES,
  TAVOLA_ACTIVITIES,
} from '../data/activities';
import { MOTOR_EXERCISES, WHO_RECOMMENDATIONS } from '../data/exercises';
import { useAppState } from '../context/AppStateContext';
import {
  CooperativeMedalKey,
  MotorCategory,
  MotorExercise,
  MotorIntensity,
  ParticipantRole,
  SocialiadiActivity,
  SocialiadiCategory,
  WhoAgeGroup,
} from '../types';
import { IllustratedFrame } from './IllustratedFrame';

const MEDAL_LABELS: Record<CooperativeMedalKey, { label: string; desc: string }> = {
  partecipazione: { label: 'Partecipazione', desc: 'Essere presenti e coinvolti' },
  continuita: { label: 'Continuità', desc: 'Tornare a incontrarsi nel tempo' },
  movimento: { label: 'Movimento', desc: 'Muoversi con piacere e gradualità' },
  collaborazione: { label: 'Collaborazione', desc: 'Aiutarsi tra generazioni' },
  reciprocita: { label: 'Reciprocità', desc: 'Insegnare e imparare a vicenda' },
};

const ActivityMotifSvg: React.FC<{ color: SocialiadiActivity['motifColor'] }> = ({ color }) => {
  const fillMap = {
    forest: '#047857',
    terracotta: '#C2310B',
    ochre: '#D9B66F',
    powder: '#6B8BA4',
    sage: '#537D61',
  };
  const stroke = fillMap[color];
  return (
    <svg viewBox="0 0 64 40" className="h-9 w-14 shrink-0" aria-hidden="true">
      <rect x="1" y="1" width="62" height="38" rx="8" fill="#EFF6FF" stroke={stroke} strokeWidth="1.5" />
      <circle cx="22" cy="20" r="9" fill={stroke} fillOpacity="0.18" stroke={stroke} strokeWidth="1.8" />
      <circle cx="40" cy="20" r="9" fill="#D9B66F" fillOpacity="0.3" stroke={stroke} strokeWidth="1.8" />
      <path d="M27 20H35" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const LifeView: React.FC = () => {
  const {
    lifeTab,
    setLifeTab,
    activeCitizen,
    medals,
    confirmSocialiadiMeeting,
    rescheduleMeeting,
    movementLogs,
    addMovementLog,
    setSection,
  } = useAppState();

  // SOCIALIADI state
  const [socCat, setSocCat] = useState<'Tutte' | SocialiadiCategory>('Tutte');
  const [socSearch, setSocSearch] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<SocialiadiActivity | null>(null);
  const [chosenRole, setChosenRole] = useState<ParticipantRole>('Giocatore');
  const [meetingActionNote, setMeetingActionNote] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('Sabato, 16:30');

  // MOVIMENTO state
  const [selectedWhoGroup, setSelectedWhoGroup] = useState<WhoAgeGroup>(activeCitizen.whoGroup);
  const [motorCat, setMotorCat] = useState<'Tutte' | MotorCategory>('Tutte');
  const [selectedExercise, setSelectedExercise] = useState<MotorExercise | null>(MOTOR_EXERCISES[0]);
  // "Muoviamoci insieme" controlled generator
  const [genAgeGroups, setGenAgeGroups] = useState<WhoAgeGroup[]>(['65+', '18-29']);
  const [genTimeMin, setGenTimeMin] = useState<number>(25);
  const [genSetting, setGenSetting] = useState<'Qualsiasi' | MotorExercise['setting']>('Qualsiasi');
  const [genMaterial, setGenMaterial] = useState<'Nessuno / Sedia' | 'Pallina morbida' | 'Elastico'>('Nessuno / Sedia');
  const [genParticipants, setGenParticipants] = useState<number>(2);
  const [generatedPlan, setGeneratedPlan] = useState<MotorExercise[]>([]);

  // Movement Diary form
  const [logTitle, setLogTitle] = useState('Camminata al parco con passo regolare');
  const [logMinutes, setLogMinutes] = useState(20);
  const [logIntensity, setLogIntensity] = useState<MotorIntensity>('Moderata');
  const [logCategory, setLogCategory] = useState<MotorCategory>('Resistenza');
  const [logWithOthers, setLogWithOthers] = useState(true);

  // CASA ATTIVA state
  const [activeZoneId, setActiveZoneId] = useState(CASA_ATTIVA_ZONES[0].id);

  const filteredActivities = useMemo(() => {
    return SOCIALIADI_ACTIVITIES.filter((a) => {
      const matchCat = socCat === 'Tutte' || a.category === socCat;
      const q = socSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.objective.toLowerCase().includes(q) ||
        a.materials.some((m) => m.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [socCat, socSearch]);

  const filteredExercises = useMemo(() => {
    return MOTOR_EXERCISES.filter((ex) => {
      const matchGroup = ex.targetGroups.includes(selectedWhoGroup);
      const matchCat = motorCat === 'Tutte' || ex.category === motorCat;
      return matchGroup && matchCat;
    });
  }, [selectedWhoGroup, motorCat]);

  const activeZone =
    CASA_ATTIVA_ZONES.find((z) => z.id === activeZoneId) || CASA_ATTIVA_ZONES[0];

  const handleGenerateSession = () => {
    const pool = MOTOR_EXERCISES.filter((ex) => {
      const coversAges =
        genAgeGroups.length === 0 ||
        genAgeGroups.some((g) => ex.targetGroups.includes(g));
      const coversSetting = genSetting === 'Qualsiasi' || ex.setting === genSetting;
      const safeMaterials =
        genMaterial === 'Elastico'
          ? true
          : genMaterial === 'Pallina morbida'
          ? !ex.materials.some((m) => m.toLowerCase().includes('elastico'))
          : !ex.materials.some(
              (m) =>
                m.toLowerCase().includes('elastico') || m.toLowerCase().includes('pallina')
            );
      return coversAges && coversSetting && safeMaterials;
    });

    const chosen: MotorExercise[] = [];
    let total = 0;
    const preferredOrder: MotorCategory[] = [
      'Mobilità',
      'Equilibrio',
      'Forza',
      'Resistenza',
      'Coordinazione',
    ];
    for (const cat of preferredOrder) {
      const candidate = pool.find((p) => p.category === cat && !chosen.includes(p));
      if (candidate && total + candidate.durationMin <= genTimeMin + 8) {
        chosen.push(candidate);
        total += candidate.durationMin;
      }
    }
    if (chosen.length === 0 && pool.length > 0) {
      chosen.push(pool[0]);
    }
    setGeneratedPlan(chosen);
  };

  const citizenLogs = movementLogs.filter((l) => l.citizenId === activeCitizen.id);
  const totalLoggedMin =
    activeCitizen.declaredMinutesWeek +
    citizenLogs.reduce((acc, l) => acc + l.minutes, 0) -
    citizenLogs.slice(0, 0).length;
  const activeWhoTarget =
    WHO_RECOMMENDATIONS.find((w) => w.group === activeCitizen.whoGroup) || WHO_RECOMMENDATIONS[3];

  const handleConfirmActivity = () => {
    if (!selectedActivity) return;
    confirmSocialiadiMeeting(
      activeCitizen.id,
      selectedActivity.title,
      selectedActivity.durationMin,
      ['partecipazione', 'collaborazione', 'movimento']
    );
    setMeetingActionNote(
      `Incontro "${selectedActivity.title}" confermato! Il diario CARE e il medagliere cooperativo sono stati aggiornati.`
    );
  };

  const handleReschedule = () => {
    if (!selectedActivity) return;
    rescheduleMeeting(activeCitizen.id, rescheduleDate, selectedActivity.title);
    setMeetingActionNote(
      `Incontro "${selectedActivity.title}" riprogrammato per ${rescheduleDate} nel diario CARE.`
    );
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
      {/* Header + 4-Area Subnavigation */}
      <div className="no-print flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#C2310B]">Pilastro 02 · LIFE — Vivere insieme</p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            Attività cooperative, movimento e vita quotidiana
          </h1>
          <p className="text-sm text-[#334155] sm:text-base">
            Scegli cosa fare insieme fuori dallo schermo: dalle olimpiadi familiari SOCIALIADI al
            movimento adattato OMS 2020, alla Casa Attiva e alla tavola condivisa.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Aree di LIFE"
          className="flex w-full gap-1.5 overflow-x-auto no-scrollbar rounded-xl bg-[#D1FAE5]/55 p-1.5 lg:w-auto"
        >
          {[
            { id: 'socialiadi', label: 'SOCIALIADI (32)', icon: Sparkles },
            { id: 'movimento', label: 'Movimento per la vita (34)', icon: Activity },
            { id: 'casa_attiva', label: 'Casa Attiva', icon: Home },
            { id: 'a_tavola', label: 'A tavola', icon: Utensils },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = lifeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLifeTab(tab.id as typeof lifeTab)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#047857] text-[#EFF6FF]'
                    : 'text-[#047857] hover:bg-white/70'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= TAB 1: SOCIALIADI ================= */}
      {lifeTab === 'socialiadi' && (
        <div className="space-y-8">
          {/* Cooperative Medal Board (No Individual Ranking) */}
          <section
            aria-labelledby="medagliere-heading"
            className="no-print rounded-2xl border border-[#047857]/15 bg-white p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#047857]/10 pb-4">
              <div>
                <h2 id="medagliere-heading" className="font-display text-xl font-bold text-[#047857]">
                  Medagliere cooperativo (zero classifica individuale)
                </h2>
                <p className="text-xs text-[#334155]">
                  Premiamo partecipazione, continuità, movimento, collaborazione e reciprocità della comunità.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2310B]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Ispirato alle FOSSELLIADI familiari</span>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
              {(Object.keys(MEDAL_LABELS) as CooperativeMedalKey[]).map((key) => (
                <div key={key} className="rounded-xl border border-[#047857]/12 bg-white p-3.5">
                  <p className="text-xs font-semibold text-[#047857]">{MEDAL_LABELS[key].label}</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#C2310B]">
                    {medals[key]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#334155]">{MEDAL_LABELS[key].desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Post-Selection Offline Screen ("Adesso mettete via il telefono...") */}
          {selectedActivity && (
            <section
              aria-labelledby="selected-activity-title"
              className="print-sheet rounded-2xl border-2 border-[#047857] bg-[#D1FAE5]/45 p-6 sm:p-8"
            >
              <div className="rounded-xl bg-[#047857] px-5 py-4 text-[#EFF6FF]">
                <p className="font-display text-xl font-bold sm:text-2xl">
                  Adesso mettete via il telefono. È il momento di stare insieme.
                </p>
                <p className="mt-1 text-xs text-[#D1FAE5]">
                  Scheda pronta per essere stampata su carta o seguita a voce insieme ai partecipanti.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#334155]">
                    <span>{selectedActivity.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{selectedActivity.durationMin} minuti</span>
                    <span aria-hidden="true">·</span>
                    <span>Ruolo scelto: {chosenRole}</span>
                  </div>

                  <h2 id="selected-activity-title" className="font-display text-2xl font-bold text-[#047857]">
                    {selectedActivity.title}
                  </h2>

                  <p className="text-sm text-[#0F172A]">
                    <strong>Obiettivo condiviso:</strong> {selectedActivity.objective}
                  </p>

                  <div>
                    <h3 className="text-sm font-bold text-[#047857]">Materiali semplici</h3>
                    <ul className="mt-1 list-disc pl-5 text-sm text-[#0F172A]">
                      {selectedActivity.materials.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#047857]">Istruzioni passo passo</h3>
                    <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm text-[#0F172A]">
                      {selectedActivity.instructions.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-t border-[#047857]/15 pt-3 text-sm sm:grid-cols-2">
                    <div>
                      <strong className="text-[#047857]">Adattamenti inclusivi:</strong>{' '}
                      <span>{selectedActivity.inclusiveAdaptations}</span>
                    </div>
                    <div>
                      <strong className="text-[#C2310B]">Precauzioni:</strong>{' '}
                      <span>{selectedActivity.precautions}</span>
                    </div>
                  </div>
                </div>

                <div className="no-print flex flex-col justify-between gap-4 rounded-xl border border-[#047857]/15 bg-white p-5 lg:col-span-4">
                  <div className="space-y-3">
                    <label htmlFor="role-play-select" className="block text-xs font-bold text-[#047857]">
                      Scegli il tuo ruolo nell’attività
                    </label>
                    <select
                      id="role-play-select"
                      value={chosenRole}
                      onChange={(e) => setChosenRole(e.target.value as ParticipantRole)}
                      className="min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                    >
                      {selectedActivity.suggestedRoles.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>

                    <div>
                      <label htmlFor="reschedule-input" className="block text-xs font-bold text-[#047857]">
                        Oppure proponi data per riprogrammare
                      </label>
                      <input
                        id="reschedule-input"
                        type="text"
                        value={rescheduleDate}
                        onChange={(e) => setRescheduleDate(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={handleConfirmActivity}
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#047857] px-4 py-2 text-sm font-semibold text-[#EFF6FF] hover:bg-[#065F46]"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Conferma incontro e aggiorna CARE</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReschedule}
                      className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#047857]/25 bg-white px-4 py-2 text-xs font-semibold text-[#047857]"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Riprogramma incontro</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#C2310B] bg-white px-4 py-2 text-xs font-semibold text-[#9E2607]"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Stampa scheda A4</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedActivity(null);
                        setMeetingActionNote(null);
                      }}
                      className="w-full py-1 text-xs font-semibold text-[#334155] underline"
                    >
                      Chiudi scheda selezionata
                    </button>
                  </div>
                </div>
              </div>

              {meetingActionNote && (
                <div
                  role="status"
                  className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-[#047857]"
                >
                  <span>{meetingActionNote}</span>
                  <button
                    type="button"
                    onClick={() => setSection('care')}
                    className="text-xs text-[#C2310B] underline"
                  >
                    Verifica aggiornamento in CARE
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Filter & Search Bar */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {(['Tutte', 'Movimento', 'Memoria', 'Creatività', 'Alimentazione', 'Scambio competenze'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSocCat(cat)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      socCat === cat
                        ? 'bg-[#047857] text-[#EFF6FF]'
                        : 'border border-[#047857]/20 bg-white text-[#047857]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full sm:w-auto sm:min-w-[240px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#334155]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Cerca attività SOCIALIADI"
                placeholder="Cerca gioco, materiale o tema..."
                value={socSearch}
                onChange={(e) => setSocSearch(e.target.value)}
                className="min-h-[44px] w-full rounded-lg border border-[#047857]/25 bg-white pl-9 pr-3 text-sm"
              />
            </div>
          </div>

          {/* 32 Activities Catalog Grid */}
          <div className="no-print grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredActivities.map((act) => (
              <article
                key={act.id}
                className="flex flex-col justify-between rounded-2xl border border-[#047857]/15 bg-white p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <ActivityMotifSvg color={act.motifColor} />
                    <div className="text-right text-xs text-[#334155]">
                      <span>{act.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono-tabular font-semibold">{act.durationMin} min</span>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#047857]">{act.title}</h3>
                  <p className="text-sm leading-relaxed text-[#0F172A]">{act.objective}</p>
                  <p className="text-xs text-[#334155]">
                    <strong>Ruoli:</strong> {act.suggestedRoles.join(', ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedActivity(act);
                    setChosenRole(act.suggestedRoles[0]);
                    setMeetingActionNote(null);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="mt-5 min-h-[40px] w-full rounded-lg border border-[#047857] bg-white px-4 py-2 text-xs font-semibold text-[#047857] transition-colors hover:bg-[#047857] hover:text-[#EFF6FF]"
                >
                  Scegli questa attività
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 2: MOVIMENTO PER LA VITA (OMS 2020) ================= */}
      {lifeTab === 'movimento' && (
        <div className="space-y-10">
          {/* Top split: WHO 2020 Age Guidelines + Gouache Park Movement */}
          <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-2xl border border-[#047857]/15 bg-white p-6 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#C2310B]">
                  Raccomandazioni OMS / WHO 2020 · Ogni movimento conta
                </p>
                <h2 className="font-display text-2xl font-bold text-[#047857]">
                  Indicazioni per fascia d’età e riduzione della sedentarietà
                </h2>
                <p className="mt-1 text-xs text-[#334155]">
                  Nota metodologica: la separazione tra 18–29 e 30–64 anni è progettuale; le linee
                  guida OMS considerano un’unica fascia adulti 18–64 anni. Non si generano
                  prescrizioni terapeutiche o programmi clinici individualizzati.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {WHO_RECOMMENDATIONS.map((rec) => (
                  <button
                    key={rec.group}
                    type="button"
                    onClick={() => setSelectedWhoGroup(rec.group)}
                    className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectedWhoGroup === rec.group
                        ? 'bg-[#047857] text-[#EFF6FF]'
                        : 'border border-[#047857]/20 bg-white text-[#047857]'
                    }`}
                  >
                    {rec.title}
                  </button>
                ))}
              </div>

              {(() => {
                const rec =
                  WHO_RECOMMENDATIONS.find((w) => w.group === selectedWhoGroup) ||
                  WHO_RECOMMENDATIONS[3];
                return (
                  <div className="space-y-3 rounded-xl border border-[#047857]/12 bg-white p-5 text-sm">
                    <p className="text-xs font-semibold text-[#334155]">{rec.whoOfficialNote}</p>
                    <p>
                      <strong className="text-[#047857]">Movimento aerobico:</strong>{' '}
                      {rec.aerobicTarget}
                    </p>
                    <p>
                      <strong className="text-[#047857]">Forza ed equilibrio:</strong>{' '}
                      {rec.strengthBalanceTarget}
                    </p>
                    <p>
                      <strong className="text-[#C2310B]">Sedentarietà e progressione:</strong>{' '}
                      {rec.sedentaryAdvice}
                    </p>
                  </div>
                );
              })()}
            </div>

            <div className="lg:col-span-5">
              <IllustratedFrame
                src={ILLUSTRATIONS.lifeMovement}
                alt="Illustrazione gouache di anziani e giovani in un parco mediterraneo che praticano esercizi di equilibrio e lancio con palline morbide"
                caption="Esercizi sicuri con appoggio stabile e progressione graduale: nessun esercizio ad alto rischio senza supervisione."
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full"
              />
            </div>
          </section>

          {/* MUOVIAMOCI INSIEME: Controlled Repertoire Generator */}
          <section
            aria-labelledby="muoviamoci-heading"
            className="rounded-2xl border border-[#047857]/18 bg-[#D1FAE5]/45 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/15 pb-4">
              <div>
                <h2 id="muoviamoci-heading" className="font-display text-2xl font-bold text-[#047857]">
                  Muoviamoci insieme — Compositore da repertorio controllato
                </h2>
                <p className="mt-1 text-sm text-[#0F172A]">
                  Seleziona età dei partecipanti, tempo, ambiente e materiali per comporre una sessione sicura tratta dalle 34 schede verificate.
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerateSession}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#047857] px-5 py-2 text-sm font-semibold text-[#EFF6FF] hover:bg-[#065F46]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Genera proposta di gruppo</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-4">
              <div>
                <p className="text-xs font-bold text-[#047857]">Fasce presenti</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {(['5-17', '18-29', '30-64', '65+'] as WhoAgeGroup[]).map((g) => {
                    const active = genAgeGroups.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() =>
                          setGenAgeGroups(
                            active ? genAgeGroups.filter((x) => x !== g) : [...genAgeGroups, g]
                          )
                        }
                        className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold ${
                          active ? 'bg-[#047857] text-white' : 'bg-white text-[#047857]'
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="gen-time" className="block text-xs font-bold text-[#047857]">
                  Tempo disponibile ({genTimeMin} min) · Persone: {genParticipants}
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="gen-time"
                    type="range"
                    min={15}
                    max={45}
                    step={5}
                    value={genTimeMin}
                    onChange={(e) => setGenTimeMin(Number(e.target.value))}
                    className="w-full"
                  />
                  <input
                    aria-label="Numero partecipanti"
                    type="number"
                    min={1}
                    max={12}
                    value={genParticipants}
                    onChange={(e) => setGenParticipants(Number(e.target.value) || 2)}
                    className="w-16 rounded-md border border-[#047857]/25 bg-white px-2 py-1 text-xs font-mono-tabular"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="gen-setting" className="block text-xs font-bold text-[#047857]">
                  Ambiente
                </label>
                <select
                  id="gen-setting"
                  value={genSetting}
                  onChange={(e) =>
                    setGenSetting(e.target.value as 'Qualsiasi' | MotorExercise['setting'])
                  }
                  className="mt-1.5 min-h-[38px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-xs font-medium"
                >
                  <option value="Qualsiasi">Qualsiasi ambiente sicuro</option>
                  <option value="Casa">Casa</option>
                  <option value="Parco / Cortile">Parco / Cortile</option>
                  <option value="Da seduti / Appoggio stabile">Da seduti / Appoggio stabile</option>
                </select>
              </div>

              <div>
                <label htmlFor="gen-mat" className="block text-xs font-bold text-[#047857]">
                  Materiali disponibili
                </label>
                <select
                  id="gen-mat"
                  value={genMaterial}
                  onChange={(e) =>
                    setGenMaterial(
                      e.target.value as 'Nessuno / Sedia' | 'Pallina morbida' | 'Elastico'
                    )
                  }
                  className="mt-1.5 min-h-[38px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-xs font-medium"
                >
                  <option value="Nessuno / Sedia">Solo sedia o piano stabile</option>
                  <option value="Pallina morbida">Pallina morbida / fazzoletto</option>
                  <option value="Elastico">Elastico morbido / bottigliette</option>
                </select>
              </div>
            </div>

            {generatedPlan.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {generatedPlan.map((ex, i) => (
                  <div key={ex.id} className="rounded-xl border border-[#047857]/20 bg-white p-4">
                    <p className="text-xs font-semibold text-[#C2310B]">
                      Fase {i + 1} · {ex.category} · {ex.durationMin} min
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#047857]">
                      {ex.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#334155]">{ex.repetitions}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedExercise(ex)}
                      className="mt-3 text-xs font-semibold text-[#047857] underline"
                    >
                      Apri scheda e fonte OMS
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Optional Movement Diary */}
          <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-2xl border border-[#047857]/15 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#047857]">
                Diario facoltativo del movimento
              </h2>
              <p className="text-sm text-[#334155]">
                Progressione settimanale di {activeCitizen.firstName} rispetto al riferimento OMS (
                {activeWhoTarget.weeklyTargetMinutes} min/settimana).
              </p>

              <div className="rounded-xl border border-[#047857]/12 bg-white p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-[#334155]">Minuti dichiarati questa settimana</span>
                  <span className="font-mono-tabular text-2xl font-bold text-[#047857]">
                    {totalLoggedMin} / {activeWhoTarget.weeklyTargetMinutes} min
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
                  <div
                    className="h-full bg-[#047857]"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((totalLoggedMin / activeWhoTarget.weeklyTargetMinutes) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addMovementLog({
                    citizenId: activeCitizen.id,
                    date: 'Oggi (Demo)',
                    activityTitle: logTitle,
                    minutes: logMinutes,
                    intensity: logIntensity,
                    category: logCategory,
                    withOthers: logWithOthers,
                  });
                }}
                className="space-y-3 border-t border-[#047857]/10 pt-4"
              >
                <p className="text-xs font-bold text-[#047857]">Registra nuova sessione</p>
                <input
                  type="text"
                  aria-label="Titolo attività svolta"
                  value={logTitle}
                  onChange={(e) => setLogTitle(e.target.value)}
                  className="min-h-[38px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <input
                    type="number"
                    aria-label="Minuti"
                    min={5}
                    max={120}
                    value={logMinutes}
                    onChange={(e) => setLogMinutes(Number(e.target.value) || 10)}
                    className="min-h-[44px] rounded-lg border border-[#047857]/30 bg-white px-3 text-sm font-mono-tabular"
                  />
                  <select
                    aria-label="Intensità"
                    value={logIntensity}
                    onChange={(e) => setLogIntensity(e.target.value as MotorIntensity)}
                    className="min-h-[44px] rounded-lg border border-[#047857]/30 bg-white px-2 text-xs"
                  >
                    <option value="Leggera">Leggera</option>
                    <option value="Moderata">Moderata</option>
                    <option value="Vigorosa adattata">Vigorosa adattata</option>
                  </select>
                  <select
                    aria-label="Tipologia"
                    value={logCategory}
                    onChange={(e) => setLogCategory(e.target.value as MotorCategory)}
                    className="min-h-[44px] rounded-lg border border-[#047857]/30 bg-white px-2 text-xs"
                  >
                    <option value="Resistenza">Resistenza</option>
                    <option value="Forza">Forza</option>
                    <option value="Equilibrio">Equilibrio</option>
                    <option value="Coordinazione">Coordinazione</option>
                    <option value="Mobilità">Mobilità</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={logWithOthers}
                    onChange={(e) => setLogWithOthers(e.target.checked)}
                  />
                  <span>Svolta in compagnia (famiglia o gruppo di cammino)</span>
                </label>
                <button
                  type="submit"
                  className="min-h-[40px] w-full rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46]"
                >
                  Aggiungi al diario
                </button>
              </form>

              <ul className="space-y-2 border-t border-[#047857]/12 pt-3 text-xs">
                {citizenLogs.map((l) => (
                  <li key={l.id} className="flex items-center justify-between">
                    <span className="text-[#0F172A]">
                      <strong>{l.activityTitle}</strong> · {l.intensity} ({l.category})
                    </span>
                    <span className="font-mono-tabular font-bold text-[#047857]">
                      +{l.minutes} min
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 34 Motor Cards Repertoire & Detail */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#047857]">
                  Repertorio motorio ({filteredExercises.length} schede · {selectedWhoGroup})
                </h2>
                <div className="flex flex-wrap gap-1">
                  {(['Tutte', 'Resistenza', 'Forza', 'Equilibrio', 'Coordinazione', 'Mobilità', 'Abilità fondamentali'] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMotorCat(cat)}
                        className={`min-h-[32px] rounded-md px-2.5 text-xs font-bold ${
                          motorCat === cat
                            ? 'bg-[#047857] text-white'
                            : 'border border-[#047857]/25 bg-white text-[#047857]'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              </div>

              {selectedExercise && (
                <div className="rounded-2xl border border-[#047857]/25 bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
                    <span className="font-bold text-[#C2310B]">
                      {selectedExercise.category} · {selectedExercise.intensity} ·{' '}
                      {selectedExercise.setting}
                    </span>
                    <span className="font-mono-tabular font-bold text-[#047857]">
                      {selectedExercise.durationMin} min · {selectedExercise.repetitions}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#047857]">
                    {selectedExercise.title}
                  </h3>
                  <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-[#0F172A]">
                    {selectedExercise.instructions.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                  <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#047857]/12 pt-3 text-xs sm:grid-cols-2">
                    <p className="text-[#0F172A]">
                      <strong className="text-[#047857]">Adattamenti:</strong>{' '}
                      {selectedExercise.adaptations}
                    </p>
                    <p className="text-[#0F172A]">
                      <strong className="text-[#C2310B]">Precauzioni:</strong>{' '}
                      {selectedExercise.precautions}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#047857]/12 pt-3 text-xs">
                    <span className="text-[#334155]">
                      Fonte: <strong>{selectedExercise.evidenceSourceLabel}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSection('evidence_lab')}
                      className="inline-flex items-center gap-1 font-bold text-[#047857] underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vedi in Evidence Lab</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="grid max-h-[420px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredExercises.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExercise(ex)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      selectedExercise?.id === ex.id
                        ? 'border-[#047857] bg-[#D1FAE5]/70'
                        : 'border-[#047857]/20 bg-white hover:bg-[#EFF6FF]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[#334155]">
                      <span>{ex.category}</span>
                      <span className="font-mono-tabular">{ex.durationMin} min</span>
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-[#047857]">
                      {ex.title}
                    </p>
                    <p className="mt-1 text-xs text-[#334155]">{ex.setting}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================= TAB 3: CASA ATTIVA ================= */}
      {lifeTab === 'casa_attiva' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <IllustratedFrame
                src={ILLUSTRATIONS.lifeCasaAttiva}
                alt="Illustrazione gouache in sezione di una casa mediterranea con soggiorno, cucina, ingresso, angolo verde e zona relax"
                caption="La casa come ambiente che invita al movimento sicuro."
              />
              <div className="no-print flex flex-wrap gap-2">
                {CASA_ATTIVA_ZONES.map((zone) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                      activeZone.id === zone.id
                        ? 'bg-[#047857] text-white'
                        : 'border border-[#047857]/25 bg-white text-[#047857]'
                    }`}
                  >
                    {zone.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="print-sheet flex flex-col justify-between rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#C2310B]">
                    Carta Casa Attiva · {activeZone.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="no-print inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#047857] px-3.5 py-1.5 text-xs font-bold text-white"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Stampa carta A4</span>
                  </button>
                </div>

                <h2 className="font-display text-2xl font-bold text-[#047857]">
                  {activeZone.name} — {activeZone.subtitle}
                </h2>

                <p className="rounded-xl bg-[#D1FAE5]/60 p-4 text-sm text-[#0F172A]">
                  <strong>Principio di affordance:</strong> {activeZone.affordancePrinciple}
                </p>

                <div>
                  <h3 className="text-sm font-bold text-[#047857]">Opportunità di movimento</h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#0F172A]">
                    {activeZone.movementOpportunities.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#047857]">Opportunità di relazione</h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#0F172A]">
                    {activeZone.relationOpportunities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>

                <p className="rounded-xl border border-[#C2310B]/35 bg-[#FFEDD5]/45 p-3.5 text-xs font-medium text-[#9E2607]">
                  <strong>Sicurezza:</strong> {activeZone.safetyReminder}
                </p>
              </div>

              <div className="mt-5 border-t border-dashed border-[#047857]/35 pt-4">
                <p className="text-xs font-bold text-[#334155]">Promemoria cartaceo da appendere:</p>
                <p className="mt-1 font-display text-base font-bold text-[#047857]">
                  “{activeZone.printablePrompt}”
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 4: A TAVOLA ================= */}
      {lifeTab === 'a_tavola' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <IllustratedFrame
                src={ILLUSTRATIONS.lifeTavola}
                alt="Illustrazione gouache di una tavola mediterranea condivisa con ortaggi di stagione, pane, olio e mani di più generazioni"
                caption="Convivialità ed educazione alimentare: nessuna dieta personalizzata."
                aspectClass="aspect-[4/3] lg:h-full"
                className="h-full"
              />
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-2xl border border-[#047857]/20 bg-white p-6">
                <h2 className="font-display text-2xl font-bold text-[#047857]">
                  Attività condivise attorno alla tavola
                </h2>
                <p className="mt-1 text-sm text-[#334155]">
                  Spesa, stagionalità, etichette e pasti insieme contro la solitudine. Nessuna dieta clinica generata.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {TAVOLA_ACTIVITIES.map((t) => (
                    <div key={t.id} className="rounded-xl border border-[#047857]/18 bg-[#EFF6FF]/55 p-4">
                      <div className="flex items-center justify-between text-xs font-bold text-[#C2310B]">
                        <span>Alimentazione condivisa</span>
                        <span className="font-mono-tabular">{t.duration}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#047857]">
                        {t.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#0F172A]">{t.description}</p>
                      <p className="mt-2 text-xs text-[#334155]">
                        <strong>Ruolo intergenerazionale:</strong> {t.intergenerationalRole}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#047857]/20 bg-[#D1FAE5]/55 p-6">
                <h3 className="font-display text-lg font-bold text-[#047857]">
                  Fonti ufficiali CREA e ISS
                </h3>
                <ul className="mt-3 space-y-3">
                  {OFFICIAL_NUTRITION_LINKS.map((link) => (
                    <li key={link.url} className="flex flex-wrap items-center justify-between gap-2 border-b border-[#047857]/15 pb-2.5 last:border-0 last:pb-0">
                      <div>
                        <p className="text-sm font-bold text-[#047857]">{link.label}</p>
                        <p className="text-xs text-[#334155]">{link.description}</p>
                      </div>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#047857]/30 bg-white px-3 py-1 text-xs font-bold text-[#047857] hover:bg-[#047857] hover:text-white"
                      >
                        <span>Apri fonte</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
