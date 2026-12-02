import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Dumbbell,
  HeartHandshake,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserPlus,
  Users,
  Utensils,
  Volume2,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CircleMember } from '../types';

interface QuickMoveProposal {
  group: 'Nonna & Nipote' | 'Vicini di casa' | 'Da seduti';
  title: string;
  durationMin: number;
  howTo: string;
}

const QUICK_MOVES: QuickMoveProposal[] = [
  {
    group: 'Nonna & Nipote',
    title: 'Staffetta delle Palline di Stoffa',
    durationMin: 15,
    howTo: 'Passatevi una pallina morbida in cerchio dicendo un ricordo felice o una ricetta.',
  },
  {
    group: 'Nonna & Nipote',
    title: 'Caccia ai 5 Colori nel Cortile',
    durationMin: 20,
    howTo: 'Camminate 15 minuti cercando foglie, fiori o dettagli di 5 colori diversi.',
  },
  {
    group: 'Vicini di casa',
    title: 'Passeggiata delle Tre Domande',
    durationMin: 20,
    howTo: '20 minuti a passo comodo in quartiere scambiandovi 3 domande curiose.',
  },
  {
    group: 'Vicini di casa',
    title: 'Cerchio del Respiro e Saluto',
    durationMin: 15,
    howTo: 'Mobilità dolce di spalle e caviglie insieme in giardino o al circolo.',
  },
  {
    group: 'Da seduti',
    title: 'Alzate dalla Sedia in Musica',
    durationMin: 10,
    howTo: 'Da seduti con schienale saldo: 8 alzate lente al ritmo della vostra canzone preferita.',
  },
  {
    group: 'Da seduti',
    title: 'Passaggio del Fazzoletto Colorato',
    durationMin: 15,
    howTo: 'Coordinazione braccia e sorriso da seduti passando un foulard senza farlo cadere.',
  },
];

interface QuickFoodIdea {
  id: string;
  label: string;
  title: string;
  tip: string;
}

const QUICK_FOODS: QuickFoodIdea[] = [
  {
    id: 'spesa',
    label: 'Spesa in coppia',
    title: 'Spesa di stagione al mercato',
    tip: 'Due generazioni scelgono insieme 3 verdure colorate, olio buono e legumi.',
  },
  {
    id: 'pranzo',
    label: 'Piatto unico',
    title: 'Piatto Unico Mediterraneo Condiviso',
    tip: 'Metà piatto di ortaggi di stagione, cereali integrali e legumi o pesce.',
  },
  {
    id: 'merenda',
    label: 'Merenda',
    title: 'Merenda con frutta fresca e acqua',
    tip: 'Pausa pomeridiana con frutta di stagione, frutta secca e due chiacchiere reali.',
  },
  {
    id: 'cena',
    label: 'Cena insieme',
    title: 'Cena delle storie anti-solitudine',
    tip: 'Ognuno porta un ingrediente semplice e si apparecchia insieme senza schermi.',
  },
];

export const HomeView: React.FC = () => {
  const {
    activeCitizen,
    setSection,
    setLifeTab,
    speakText,
    citizens,
    medals,
    circleMembers,
    territorialOrgs,
    selectedSemaforo,
    triggerNodoSignal,
    quickAddCircleInvite,
    confirmSocialiadiMeeting,
    rescheduleMeeting,
    joinTerritorialOrg,
  } = useAppState();

  const [bondFeedback, setBondFeedback] = useState<string | null>(null);
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState<CircleMember['roleLabel']>('Vicino');
  const [lastCreatedCode, setLastCreatedCode] = useState<string | null>(null);

  const [moveGroup, setMoveGroup] = useState<QuickMoveProposal['group']>('Nonna & Nipote');
  const [moveIdx, setMoveIdx] = useState(0);
  const [foodIdx, setFoodIdx] = useState(0);

  const moveOptions = QUICK_MOVES.filter((m) => m.group === moveGroup);
  const currentMove = moveOptions[moveIdx % moveOptions.length] || QUICK_MOVES[0];
  const currentFood = QUICK_FOODS[foodIdx] || QUICK_FOODS[0];

  const myCircleCount = circleMembers.filter((m) => m.citizenId === activeCitizen.id).length;

  const trafficStatus = selectedSemaforo
    ? {
        green: {
          label: 'VERDE · Sto bene!',
          sectionClass: 'border-[#047857] bg-[#ECFDF5]/60',
          ringClass: 'ring-4 ring-[#047857] bg-[#ECFDF5]',
          dotClass: 'bg-[#047857]',
          badgeClass: 'bg-[#047857] text-white',
        },
        yellow: {
          label: 'GIALLO · Vorrei compagnia',
          sectionClass: 'border-[#D97706] bg-[#FEF3C7]/45',
          ringClass: 'ring-4 ring-[#FBBF24] bg-[#FEF3C7]',
          dotClass: 'bg-[#FBBF24]',
          badgeClass: 'bg-[#FBBF24] text-[#0F172A]',
        },
        red: {
          label: 'ROSSO · Ho bisogno di supporto',
          sectionClass: 'border-[#C2310B] bg-[#FFF1F2]/60',
          ringClass: 'ring-4 ring-[#C2310B] bg-[#FFE4E6]',
          dotClass: 'bg-[#C2310B]',
          badgeClass: 'bg-[#C2310B] text-white',
        },
      }[selectedSemaforo]
    : {
        label: 'Stato neutro · Scegli il tuo colore',
        sectionClass: 'border-[#CBD5E1] bg-white',
        ringClass: 'ring-4 ring-[#CBD5E1] bg-[#F8FAFC]',
        dotClass: 'bg-[#94A3B8]',
        badgeClass: 'bg-[#E2E8F0] text-[#334155]',
      };

  const handleTrafficLightClick = (
    signal: 'bene' | 'compagnia' | 'contatto',
    message: string
  ) => {
    triggerNodoSignal(activeCitizen.id, signal);
    speakText(message);
    if (signal === 'bene') setSection('state_green');
    else if (signal === 'compagnia') setSection('state_yellow');
    else setSection('state_red');
  };

  const handleQuickInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const targetName = inviteName.trim() || 'Marco (Vicino)';
    const token = quickAddCircleInvite(activeCitizen.id, targetName, inviteRelation);
    setLastCreatedCode(token.code);
    setInviteName('');
    setBondFeedback(
      `Fatto! ${targetName} (${inviteRelation}) aggiunto alla rete di ${activeCitizen.firstName}. Codice invito: ${token.code}`
    );
  };

  const handleDoMoveNow = () => {
    confirmSocialiadiMeeting(activeCitizen.id, currentMove.title, currentMove.durationMin, [
      'movimento',
      'collaborazione',
      'partecipazione',
    ]);
    const msg = `Fatto! "${currentMove.title}" registrato per ${activeCitizen.firstName} (+${currentMove.durationMin} min e +3 medaglie).`;
    setBondFeedback(msg);
    speakText(msg);
  };

  const handleOrganizeMealNow = () => {
    rescheduleMeeting(activeCitizen.id, 'Oggi · A tavola', currentFood.title);
    confirmSocialiadiMeeting(activeCitizen.id, currentFood.title, 20, [
      'partecipazione',
      'reciprocita',
    ]);
    const msg = `Tavola organizzata! "${currentFood.title}" confermato per ${activeCitizen.firstName}.`;
    setBondFeedback(msg);
    speakText(msg);
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-5 px-3 py-4 sm:space-y-6 sm:px-6 sm:py-6">
      {/* FIRST SCREEN CORE: OFFICIAL ICON + "SOCIALIADI" + NEUTRAL-TO-COLORED TRAFFIC LIGHT */}
      <section
        aria-labelledby="home-semaforo-heading"
        className={`rounded-3xl border-2 p-4 shadow-sm transition-colors duration-300 sm:p-7 ${trafficStatus.sectionClass}`}
      >
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-6">
          {/* App Icon + SOCIALIADI Wordmark + Neutral/Selected Status Ring */}
          <div className="flex flex-col items-center gap-2.5 text-center lg:col-span-4">
            <div className={`relative rounded-[24px] p-1.5 transition-all duration-300 sm:rounded-[28px] ${trafficStatus.ringClass}`}>
              <img
                src="/assets/aistudio/Icona_0ff15107.JPG"
                alt="Icona ufficiale SOCIALIADI"
                className="h-28 w-28 rounded-2xl object-cover shadow-md sm:h-36 sm:w-36 sm:rounded-3xl lg:h-40 lg:w-40"
              />
              <span
                aria-hidden="true"
                className={`absolute -bottom-1.5 -right-1.5 h-7 w-7 rounded-full border-4 border-white shadow transition-colors duration-300 sm:h-8 sm:w-8 ${trafficStatus.dotClass}`}
              />
            </div>

            <div className="space-y-1">
              <p className="font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Socialiadi
              </p>
              <span
                className={`inline-block rounded-lg px-3 py-1 text-xs font-extrabold transition-colors duration-300 ${trafficStatus.badgeClass}`}
              >
                {trafficStatus.label}
              </span>
              <p className="text-xs font-semibold text-[#475569]">
                La vita si gioca fuori dallo schermo
              </p>
            </div>
          </div>

          {/* 3-Color Traffic-Light Selector (Neutral cards until user clicks/hovers) */}
          <div className="space-y-3.5 sm:space-y-4 lg:col-span-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-start">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#475569]">
                  ASCOLTAMI · {activeCitizen.firstName} ({activeCitizen.age} anni)
                </p>
                <h1
                  id="home-semaforo-heading"
                  className="font-display text-xl font-bold text-[#0F172A] sm:text-3xl"
                >
                  Come stai oggi? Tocca un colore per iniziare:
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSection('login')}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-[#047857]/35 bg-[#ECFDF5] px-3 py-1.5 text-xs font-extrabold text-[#047857] hover:bg-[#D1FAE5] sm:flex-initial"
                >
                  <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Inserisci dati & consensi</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      `Socialiadi. Tocca un colore del semaforo: Verde se stai bene, Giallo se sei indecisa e vuoi compagnia, Rosso se hai bisogno del medico o di un supporto rapido.`
                    )
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-extrabold text-[#334155] hover:bg-[#E2E8F0]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Ascolta</span>
                </button>
              </div>
            </div>

            {/* 3 Traffic-Light Buttons: Neutral surface initially, lights up in its color on click/hover */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() =>
                  handleTrafficLightClick(
                    'bene',
                    `${activeCitizen.firstName} sta bene! Ecco tante attività da fare insieme oggi.`
                  )
                }
                className={`group flex flex-col items-start justify-between gap-3 rounded-2xl border-2 p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                  selectedSemaforo === 'green'
                    ? 'border-[#047857] bg-[#047857] text-white'
                    : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#047857] hover:bg-[#047857] hover:text-white'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="h-7 w-7 rounded-full border-2 border-white bg-[#10B981] shadow" />
                  <ArrowRight className="h-4 w-4 opacity-75 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold">Verde · Sto bene!</p>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      selectedSemaforo === 'green'
                        ? 'text-[#ECFDF5]'
                        : 'text-[#475569] group-hover:text-[#ECFDF5]'
                    }`}
                  >
                    Apri tante idee per muoverti, giocare e mangiare insieme.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleTrafficLightClick(
                    'compagnia',
                    `Se sei indecisa, avere compagnia oggi ti farà stare meglio!`
                  )
                }
                className={`group flex flex-col items-start justify-between gap-3 rounded-2xl border-2 p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                  selectedSemaforo === 'yellow'
                    ? 'border-[#D97706] bg-[#FBBF24] text-[#0F172A]'
                    : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#D97706] hover:bg-[#FBBF24] hover:text-[#0F172A]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="h-7 w-7 rounded-full border-2 border-[#0F172A]/20 bg-[#FBBF24] shadow group-hover:border-[#0F172A]" />
                  <ArrowRight className="h-4 w-4 opacity-75 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold">Giallo · Compagnia</p>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      selectedSemaforo === 'yellow'
                        ? 'font-bold text-[#0F172A]'
                        : 'text-[#475569] group-hover:font-bold group-hover:text-[#0F172A]'
                    }`}
                  >
                    Indecisa? Insieme è meglio: caffè, visita o gruppo vicino.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleTrafficLightClick(
                    'contatto',
                    `${activeCitizen.firstName}, ti colleghiamo subito al medico o a un aiuto rapido.`
                  )
                }
                className={`group flex flex-col items-start justify-between gap-3 rounded-2xl border-2 p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                  selectedSemaforo === 'red'
                    ? 'border-[#C2310B] bg-[#C2310B] text-white'
                    : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A] hover:border-[#C2310B] hover:bg-[#C2310B] hover:text-white'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="h-7 w-7 rounded-full border-2 border-white bg-[#EF4444] shadow" />
                  <ArrowRight className="h-4 w-4 opacity-75 group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold">Rosso · Ho bisogno</p>
                  <p
                    className={`mt-0.5 text-xs font-medium ${
                      selectedSemaforo === 'red'
                        ? 'text-[#FFEDD5]'
                        : 'text-[#475569] group-hover:text-[#FFEDD5]'
                    }`}
                  >
                    Collega subito al Medico o a chi può risolvere in breve.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE FEEDBACK BANNER WHEN ANY BOND IS TRIGGERED */}
      {bondFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#047857] bg-[#D1FAE5] px-5 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-sm"
        >
          <span className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
            <span>{bondFeedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setBondFeedback(null)}
            className="rounded-lg bg-white px-3 py-1 text-xs font-extrabold text-[#047857] hover:bg-[#ECFDF5]"
          >
            OK
          </button>
        </div>
      )}

      {/* ================= THE 4 QUICK BONDS ================= */}
      <section aria-label="I 4 Bond di azione rapida" className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* BOND 1: CREA RETE IN 10 SECONDI (BLU COBALTO) */}
        <article className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#1D4ED8] bg-white shadow-sm">
          <div className="flex items-center justify-between bg-[#1D4ED8] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBBF24] text-[#0F172A]">
                <UserPlus className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#DBEAFE]">Bond 1 · Rete & Persone</p>
                <h2 className="font-display text-xl font-bold">Metti in contatto subito</h2>
              </div>
            </div>
            <span className="rounded-lg bg-white/20 px-2.5 py-1 font-mono-tabular text-xs font-extrabold">
              {myCircleCount} in rete
            </span>
          </div>

          <div className="flex-1 space-y-4 p-5">
            <form
              onSubmit={handleQuickInvite}
              className="space-y-3 rounded-2xl border-2 border-[#1D4ED8]/20 bg-[#EFF6FF] p-4"
            >
              <p className="text-xs font-extrabold text-[#1D4ED8]">
                Invita un vicino, nipote o amico in 10 secondi:
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <input
                  type="text"
                  aria-label="Nome della persona da invitare"
                  placeholder="Nome (es. Marco)"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="min-h-[44px] w-full flex-1 rounded-xl border-2 border-[#1D4ED8]/30 bg-white px-3 text-sm font-semibold text-[#0F172A] sm:min-w-[140px]"
                />
                <div className="flex gap-2">
                  <select
                    aria-label="Ruolo nella rete"
                    value={inviteRelation}
                    onChange={(e) => setInviteRelation(e.target.value as CircleMember['roleLabel'])}
                    className="min-h-[44px] flex-1 rounded-xl border-2 border-[#1D4ED8]/30 bg-white px-2.5 text-sm font-bold text-[#0F172A] sm:flex-initial"
                  >
                    <option value="Vicino">Vicino</option>
                    <option value="Familiare">Familiare</option>
                    <option value="Giovane">Giovane</option>
                    <option value="Volontario">Volontario</option>
                  </select>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-extrabold text-white hover:bg-[#1E40AF] shrink-0"
                  >
                    Crea legame
                  </button>
                </div>
              </div>
              {lastCreatedCode && (
                <p className="text-xs font-bold text-[#1D4ED8]">
                  Invito pronto! Codice: <span className="font-mono-tabular underline">{lastCreatedCode}</span>
                </p>
              )}
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setSection('link')}
                className="inline-flex min-h-[44px] items-center gap-1 text-[#1D4ED8] hover:underline"
              >
                <span>Apri LINK e Banca del Tempo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSection('care')}
                className="inline-flex min-h-[44px] items-center gap-1 text-[#C2310B] hover:underline"
              >
                <span>ASCOLTAMI & Scheda A4</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* BOND 2: MUOVIAMOCI INSIEME ORA (VERDE SMERALDO) */}
        <article className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#047857] bg-white shadow-sm">
          <div className="flex items-center justify-between bg-[#047857] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#047857]">
                <Dumbbell className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#D1FAE5]">Bond 2 · Movimento & Giochi</p>
                <h2 className="font-display text-xl font-bold">Proponi esercizio per {activeCitizen.firstName}</h2>
              </div>
            </div>
            <span className="rounded-lg bg-white/20 px-2.5 py-1 font-mono-tabular text-xs font-extrabold">
              {activeCitizen.declaredMinutesWeek} min/sett
            </span>
          </div>

          <div className="flex-1 space-y-3.5 p-5">
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:gap-2 sm:pb-0">
              {(['Nonna & Nipote', 'Vicini di casa', 'Da seduti'] as const).map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => {
                    setMoveGroup(grp);
                    setMoveIdx(0);
                  }}
                  className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 ${
                    moveGroup === grp
                      ? 'bg-[#047857] text-white'
                      : 'border-2 border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border-2 border-[#047857]/25 bg-[#ECFDF5] p-3.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#047857]">
                <span>Proposta su misura · {currentMove.durationMin} min</span>
                <button
                  type="button"
                  onClick={() => setMoveIdx((i) => i + 1)}
                  className="inline-flex min-h-[36px] items-center gap-1 underline"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Altra idea</span>
                </button>
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                {currentMove.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#334155]">{currentMove.howTo}</p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleDoMoveNow}
                className="inline-flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-[#065F46]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Fatto insieme! (+{currentMove.durationMin} min)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('movimento');
                }}
                className="min-h-[44px] w-full rounded-xl border-2 border-[#047857] px-3.5 py-2 text-xs font-extrabold text-[#047857] hover:bg-[#ECFDF5] sm:w-auto"
              >
                32 Giochi & 34 Schede →
              </button>
            </div>
          </div>
        </article>

        {/* BOND 3: MANGIAMO BENE INSIEME (MELOGRANO / CORALLO) */}
        <article className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#9D174D] bg-white shadow-sm">
          <div className="flex items-center justify-between bg-[#9D174D] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#9D174D]">
                <Utensils className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#FCE7F3]">Bond 3 · Alimentazione & Tavola</p>
                <h2 className="font-display text-xl font-bold">Mangiamo bene e insieme</h2>
              </div>
            </div>
            <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-extrabold">
              Convivialità
            </span>
          </div>

          <div className="flex-1 space-y-3.5 p-5">
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:gap-2 sm:pb-0">
              {QUICK_FOODS.map((f, idx) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFoodIdx(idx)}
                  className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 ${
                    foodIdx === idx
                      ? 'bg-[#9D174D] text-white'
                      : 'border-2 border-[#9D174D]/30 bg-[#FDF2F8] text-[#9D174D] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border-2 border-[#9D174D]/25 bg-[#FDF2F8] p-3.5">
              <p className="text-xs font-bold text-[#9D174D]">
                Proposta conviviale di stagione (non dieta clinica)
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                {currentFood.title}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#334155]">{currentFood.tip}</p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleOrganizeMealNow}
                className="inline-flex min-h-[46px] w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[#C2310B] px-4 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-[#9E2607]"
              >
                <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Organizza a tavola oggi!</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('a_tavola');
                }}
                className="min-h-[44px] w-full rounded-xl border-2 border-[#9D174D] px-3.5 py-2 text-xs font-extrabold text-[#9D174D] hover:bg-[#FDF2F8] sm:w-auto"
              >
                A Tavola & CREA/ISS →
              </button>
            </div>
          </div>
        </article>

        {/* BOND 4: GRUPPI REALI VICINI & CASA ATTIVA (TEAL #0F766E) */}
        <article className="flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#0F766E] bg-white shadow-sm">
          <div className="flex items-center justify-between bg-[#0F766E] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#CCFBF1]">Bond 4 · Quartiere & Gruppi</p>
                <h2 className="font-display text-xl font-bold">Chi c’è vicino a {activeCitizen.firstName}?</h2>
              </div>
            </div>
            <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-extrabold">
              Luoghi pubblici
            </span>
          </div>

          <div className="flex-1 space-y-3 p-5">
            {territorialOrgs.slice(0, 2).map((org) => {
              const joined = org.joinedCitizenIds.includes(activeCitizen.id);
              return (
                <div
                  key={org.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0F766E]/20 bg-[#F0FDFA] p-3.5"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#0F766E]">
                      {org.zone} · {org.schedule}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">{org.name}</h3>
                    <p className="text-xs font-medium text-[#334155]">{org.activityTitle}</p>
                  </div>
                  <button
                    type="button"
                    disabled={joined}
                    onClick={() => {
                      joinTerritorialOrg(org.id, activeCitizen.id);
                      setBondFeedback(
                        `Perfetto! ${activeCitizen.firstName} partecipa con "${org.name}".`
                      );
                    }}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-extrabold transition-colors ${
                      joined
                        ? 'bg-[#D1FAE5] text-[#047857]'
                        : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                    }`}
                  >
                    {joined ? 'Iscritto! Ci vediamo lì' : 'Partecipo anch’io'}
                  </button>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('casa_attiva');
                }}
                className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
              >
                <span>Schede Casa Attiva A4</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setSection('link')}
                className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
              >
                <span>Tutti i gruppi & Referente</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* COMPACT LIVE IMPACT + DIRECT HYPERLINKS TO ALL SECTIONS */}
      <section className="rounded-3xl border-2 border-[#0F172A]/12 bg-white p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-[#EFF6FF] p-3">
            <p className="text-xs font-bold text-[#1D4ED8]">Cittadini attivi</p>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
              {citizens.length}
            </p>
          </div>
          <div className="rounded-xl bg-[#ECFDF5] p-3">
            <p className="text-xs font-bold text-[#047857]">Incontri svolti</p>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
              {citizens.reduce((acc, c) => acc + c.participationCount, 0)}
            </p>
          </div>
          <div className="rounded-xl bg-[#FEF3C7] p-3">
            <p className="text-xs font-bold text-[#92400E]">Minuti movimento</p>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
              {citizens.reduce((acc, c) => acc + c.declaredMinutesWeek, 0)}
            </p>
          </div>
          <div className="rounded-xl bg-[#FCE7F3] p-3">
            <p className="text-xs font-bold text-[#9D174D]">Medaglie insieme</p>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#0F172A]">
              {Object.values(medals).reduce((a, b) => a + b, 0)}
            </p>
          </div>
        </div>

        {/* Hyperlinks to Explore All Full Sections */}
        <div className="mt-5 border-t border-[#0F172A]/10 pt-4">
          <p className="text-xs font-extrabold uppercase tracking-wide text-[#334155]">
            Esplora tutte le sezioni complete e i dati approfonditi:
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSection('care')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#C2310B]/30 bg-[#FFF7ED] px-3.5 py-2 text-xs font-extrabold text-[#C2310B] hover:bg-[#FFEDD5]"
            >
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>CARE & ASCOLTAMI A4</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSection('life');
                setLifeTab('socialiadi');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#047857]/30 bg-[#ECFDF5] px-3.5 py-2 text-xs font-extrabold text-[#047857] hover:bg-[#D1FAE5]"
            >
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>LIFE (32 Giochi · 34 Esercizi · Casa · Tavola)</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('link')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#1D4ED8]/30 bg-[#EFF6FF] px-3.5 py-2 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#DBEAFE]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>LINK & Banca del Tempo</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('trust_center')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <span>Trust Center (GDPR)</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('evidence_lab')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <BookOpen className="h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
              <span>Evidence Lab</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('community_hub')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <Building2 className="h-4 w-4 shrink-0 text-[#9D174D]" aria-hidden="true" />
              <span>Community Hub (Comuni & Bandi)</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('health_hub')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3.5 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-[#F8FAFC]"
            >
              <Stethoscope className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
              <span>Health Hub (ASL & Chinesiologi)</span>
            </button>

            <button
              type="button"
              onClick={() => setSection('impact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-white px-3.5 py-2 text-xs font-extrabold text-[#C2310B] hover:bg-[#F8FAFC]"
            >
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dati & Research Observatory</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
