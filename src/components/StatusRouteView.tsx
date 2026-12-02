import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Clock,
  Coffee,
  Dumbbell,
  Footprints,
  HandHelping,
  Heart,
  MapPin,
  MessageCircleHeart,
  PhoneCall,
  Send,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  UserPlus,
  Users,
  Utensils,
  Volume2,
} from 'lucide-react';
import { MOTOR_EXERCISES, WHO_RECOMMENDATIONS } from '../data/exercises';
import { TAVOLA_ACTIVITIES } from '../data/activities';
import { useAppState } from '../context/AppStateContext';
import { CircleMember, MotorCategory, MotorExercise, OrganizationalState } from '../types';

interface StatusRouteViewProps {
  mode: OrganizationalState;
}

interface IconActionTile {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  btnClass: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

interface SimpleRecipe {
  id: string;
  title: string;
  time: string;
  tag: string;
  ingredients: string[];
  steps: string[];
  guidelineNote: string;
}

const SIMPLE_RECIPES: SimpleRecipe[] = [
  {
    id: 'rec-1',
    title: 'Pasta e ceci del buon vicinato',
    time: '25 min',
    tag: 'Piatto unico · Legumi & Cereali',
    ingredients: ['Pasta corta integrale', 'Ceci già lessati', 'Rosmarino', 'Olio EVO e pomodoro'],
    steps: [
      'Scalda un filo d’olio con rosmarino e aggiungi i ceci con un mestolo d’acqua calda.',
      'Cuoci la pasta insieme ai ceci negli ultimi 8 minuti perché resti cremosa.',
      'Impiatta con un filo d’olio a crudo e condividi a tavola senza schermi.',
    ],
    guidelineNote: 'Linee Guida CREA 2018: più legumi e cereali integrali per energia costante.',
  },
  {
    id: 'rec-2',
    title: 'Piatto Unico dei 4 Colori',
    time: '20 min',
    tag: 'Stagionalità · Facile e fresco',
    ingredients: ['Verdura verde di stagione', 'Carote o zucca', 'Pomodorini', 'Pane integrale + ricotta o pesce'],
    steps: [
      'Lava e taglia insieme agli ospiti 3–4 ortaggi di colori diversi.',
      'Riempi metà piatto con le verdure colorate condite con limone e olio EVO.',
      'Completa con una fonte proteica leggera e pane tostato.',
    ],
    guidelineNote: 'ISS MaestraNatura & CREA: metà piatto di ortaggi e colori di stagione.',
  },
  {
    id: 'rec-3',
    title: 'Vellutata calda di zucca e crostini',
    time: '25 min',
    tag: 'Confortevole · Ideale la sera',
    ingredients: ['Zucca a cubetti', '1 patata', 'Porro o cipolla dolce', 'Crostini di pane'],
    steps: [
      'Fai stufare zucca, patata e porro con acqua o brodo vegetale leggero per 15 minuti.',
      'Frulla fino a ottenere una crema morbida e aggiungi un cucchiaio d’olio EVO.',
      'Servi calda con crostini croccanti e due chiacchiere tranquille.',
    ],
    guidelineNote: 'CREA Sapermangiare: piatto caldo digeribile, poco sale, ricco di fibra.',
  },
  {
    id: 'rec-4',
    title: 'Merenda di stagione: mela, noci e tisana',
    time: '10 min',
    tag: 'Zero fatica · Conviviale',
    ingredients: ['1 mela o pera di stagione', '4 gherigli di noce', 'Tisana calda o acqua e limone'],
    steps: [
      'Prepara l’infuso caldo in due tazze di ceramica.',
      'Taglia la frutta a fettine su un piatto condiviso insieme alle noci.',
      'Godetevi 15 minuti seduti comodi raccontandovi la giornata.',
    ],
    guidelineNote: 'Educazione alimentare conviviale (non dieta clinica).',
  },
];

export const StatusRouteView: React.FC<StatusRouteViewProps> = ({ mode }) => {
  const {
    activeCitizen,
    pacts,
    circleMembers,
    setSection,
    setLifeTab,
    setHealthTab,
    setCommunityTab,
    triggerNodoSignal,
    confirmSocialiadiMeeting,
    rescheduleMeeting,
    addMovementLog,
    quickAddCircleInvite,
    joinTerritorialOrg,
    territorialOrgs,
    createReferral,
    updateCitizenOrgState,
    speakText,
  } = useAppState();

  // Which icon tile is currently open in the interactive panel below
  const [openTileId, setOpenTileId] = useState<string>(
    mode === 'green' ? 'g-move' : mode === 'yellow' ? 'y-food' : 'r-family'
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  const selectTile = (tileId: string) => {
    setOpenTileId(tileId);
    setFeedback(null);
    setTimeout(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  // VERDE: Exercise Lab State
  const [exerciseCat, setExerciseCat] = useState<'Tutte' | MotorCategory>('Tutte');
  const [selectedExercise, setSelectedExercise] = useState<MotorExercise | null>(
    MOTOR_EXERCISES.find((e) => e.targetGroups.includes(activeCitizen.whoGroup)) || MOTOR_EXERCISES[0]
  );
  const [completedExerciseIds, setCompletedExerciseIds] = useState<string[]>([]);
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState<CircleMember['roleLabel']>('Vicino');

  // GIALLO: Keep in touch & Ricetta + Amico State
  const [selectedRecipe, setSelectedRecipe] = useState<SimpleRecipe>(SIMPLE_RECIPES[0]);
  const [recipeFriend, setRecipeFriend] = useState<string>('Mario R. (76 anni · Giallo oggi)');
  const [customFriendName, setCustomFriendName] = useState('');
  const [keepInTouchMsg, setKeepInTouchMsg] = useState('Ciao Mario! Ti va di sentirci o prendere un caffè oggi?');
  const [keepInTouchStage, setKeepInTouchStage] = useState<'idle' | 'sent' | 'replied'>('idle');

  // ROSSO: Live Family / Loved One Contact Simulator State
  const currentPact = pacts[activeCitizen.id];
  const myCircleContacts = circleMembers.filter((m) => m.citizenId === activeCitizen.id);
  const defaultLovedOne =
    currentPact?.contacts?.[0]?.name ||
    myCircleContacts.find((m) => m.roleLabel === 'Familiare' || m.roleLabel === 'Vicino')?.name ||
    activeCitizen.networkCoordinatorName;

  const contactOptions = Array.from(
    new Set([
      defaultLovedOne,
      ...myCircleContacts.map((m) => `${m.name} (${m.roleLabel})`),
      'Luca Conti (Familiare)',
      'Anna Verdi (Amica / Vicina)',
    ])
  ).slice(0, 4);

  const [selectedRedContact, setSelectedRedContact] = useState<string>(contactOptions[0]);
  const [redContactMethod, setRedContactMethod] = useState<'Chiamata vocale' | 'Passa da me' | 'Messaggio rapido'>('Chiamata vocale');
  const [redCustomMessage, setRedCustomMessage] = useState('Ciao, oggi non mi sento tanto bene: possiamo sentirci un momento?');
  const [redSimStage, setRedSimStage] = useState<'idle' | 'sent' | 'answered'>('idle');
  const [redMedicalNote, setRedMedicalNote] = useState('Vorrei un parere breve dal medico della Casa della Comunità.');

  const whoGuideline =
    WHO_RECOMMENDATIONS.find((w) => w.group === activeCitizen.whoGroup) || WHO_RECOMMENDATIONS[3];

  const matchingExercises = MOTOR_EXERCISES.filter(
    (ex) =>
      ex.targetGroups.includes(activeCitizen.whoGroup) &&
      (exerciseCat === 'Tutte' || ex.category === exerciseCat)
  );

  const switchStatusPage = (nextMode: OrganizationalState) => {
    const signalMap = {
      green: 'bene',
      yellow: 'compagnia',
      red: 'contatto',
    } as const;
    triggerNodoSignal(activeCitizen.id, signalMap[nextMode]);
    setSection(
      nextMode === 'green' ? 'state_green' : nextMode === 'yellow' ? 'state_yellow' : 'state_red'
    );
    setOpenTileId(nextMode === 'green' ? 'g-move' : nextMode === 'yellow' ? 'y-food' : 'r-family');
    setFeedback(null);
    setKeepInTouchStage('idle');
    setRedSimStage('idle');
  };

  const bannerConfig = {
    green: {
      sectionClass: 'border-[#047857] bg-[#047857] text-white',
      ringClass: 'ring-4 ring-[#34D399]',
      badgeClass: 'bg-white/20 text-white',
      badgeText: `Socialiadi · Verde · ${activeCitizen.firstName} sta bene`,
      title: 'Scegli un’icona per aprire le attività di oggi',
      subtitle:
        'Esercizi guidati OMS 2020, alimentazione mediterranea, inviti in rete o gruppi vicini.',
      subtitleClass: 'text-[#ECFDF5]',
      listenText: `${activeCitizen.firstName} sta bene! Tocca un’icona per aprire gli esercizi con linee guida, la tavola, gli inviti o i gruppi.`,
      listenBtnClass: 'bg-white text-[#047857] hover:bg-[#ECFDF5]',
    },
    yellow: {
      sectionClass: 'border-[#D97706] bg-[#FBBF24] text-[#0F172A]',
      ringClass: 'ring-4 ring-[#0F172A]',
      badgeClass: 'bg-[#0F172A] text-[#FBBF24]',
      badgeText: `Socialiadi · Giallo · Compagnia & Condivisione`,
      title: `${activeCitizen.firstName}, tocca un’icona per fare qualcosa insieme`,
      subtitle:
        'Cucina una ricetta semplice con un amico, avvia «Keep in touch» con Mario o fai due chiacchiere.',
      subtitleClass: 'text-[#0F172A]',
      listenText: `${activeCitizen.firstName}, tocca un’icona: prepara una ricetta con un amico, connettiti con Mario con Keep in touch, senti una voce amica o passa al circolo.`,
      listenBtnClass: 'bg-[#0F172A] text-white hover:bg-[#1E293B]',
    },
    red: {
      sectionClass: 'border-[#C2310B] bg-[#C2310B] text-white',
      ringClass: 'ring-4 ring-[#FCA5A5]',
      badgeClass: 'bg-white text-[#C2310B]',
      badgeText: `Socialiadi · Rosso · Supporto e Contatti Immediati`,
      title: `${activeCitizen.firstName}, tocca l’icona di chi vuoi attivare ora`,
      subtitle:
        'Contatta subito un familiare o un’amica cara, collega il Medico, chiedi aiuto pratico o consulta il 112.',
      subtitleClass: 'text-[#FFEDD5]',
      listenText: `${activeCitizen.firstName}, tocca un’icona per contattare un familiare o una persona cara, collegarti al Medico, chiedere aiuto pratico o chiamare il 112.`,
      listenBtnClass: 'bg-white text-[#C2310B] hover:bg-[#FFEDD5]',
    },
  }[mode];

  const greenTiles: IconActionTile[] = [
    {
      id: 'g-move',
      title: 'Esercizi OMS',
      subtitle: `${matchingExercises.length} esercizi adattati (${activeCitizen.whoGroup} anni).`,
      cta: 'Apri esercizi',
      iconBg: 'bg-[#D1FAE5]',
      iconColor: 'text-[#047857]',
      borderColor: 'border-[#047857]',
      btnClass: 'bg-[#047857] text-white hover:bg-[#065F46]',
      icon: Dumbbell,
    },
    {
      id: 'g-food',
      title: 'Mangiamo bene',
      subtitle: 'Idee stagionali CREA / ISS da preparare insieme.',
      cta: 'Apri proposte',
      iconBg: 'bg-[#FCE7F3]',
      iconColor: 'text-[#9D174D]',
      borderColor: 'border-[#9D174D]',
      btnClass: 'bg-[#9D174D] text-white hover:bg-[#831843]',
      icon: Utensils,
    },
    {
      id: 'g-invite',
      title: 'Invita un amico',
      subtitle: 'Crea un legame in 10 secondi con vicino o nipote.',
      cta: 'Apri invito',
      iconBg: 'bg-[#DBEAFE]',
      iconColor: 'text-[#1D4ED8]',
      borderColor: 'border-[#1D4ED8]',
      btnClass: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
      icon: UserPlus,
    },
    {
      id: 'g-group',
      title: 'Gruppi vicini',
      subtitle: 'Cammino, biblioteche e associazioni del quartiere.',
      cta: 'Apri gruppi',
      iconBg: 'bg-[#CCFBF1]',
      iconColor: 'text-[#0F766E]',
      borderColor: 'border-[#0F766E]',
      btnClass: 'bg-[#0F766E] text-white hover:bg-[#115E59]',
      icon: MapPin,
    },
  ];

  const yellowTiles: IconActionTile[] = [
    {
      id: 'y-food',
      title: 'Ricetta & Amico',
      subtitle: 'Scegli una ricetta semplice e invita un amico a tavola.',
      cta: 'Apri ricette',
      iconBg: 'bg-[#FCE7F3]',
      iconColor: 'text-[#9D174D]',
      borderColor: 'border-[#9D174D]',
      btnClass: 'bg-[#9D174D] text-white hover:bg-[#831843]',
      icon: ChefHat,
    },
    {
      id: 'y-keep',
      title: 'Keep in touch',
      subtitle: 'Anche Mario (76 anni) oggi vuole compagnia! Sentitevi.',
      cta: 'Scrivi a Mario',
      iconBg: 'bg-[#DBEAFE]',
      iconColor: 'text-[#1D4ED8]',
      borderColor: 'border-[#1D4ED8]',
      btnClass: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
      icon: Coffee,
    },
    {
      id: 'y-call',
      title: 'Voce amica',
      subtitle: `Chiedi a ${defaultLovedOne} una chiamata o visita breve.`,
      cta: 'Contatta ora',
      iconBg: 'bg-[#D1FAE5]',
      iconColor: 'text-[#047857]',
      borderColor: 'border-[#047857]',
      btnClass: 'bg-[#047857] text-white hover:bg-[#065F46]',
      icon: PhoneCall,
    },
    {
      id: 'y-club',
      title: 'Passa al circolo',
      subtitle: 'Incontri leggeri vicino a casa senza impegno.',
      cta: 'Vedi luoghi',
      iconBg: 'bg-[#CCFBF1]',
      iconColor: 'text-[#0F766E]',
      borderColor: 'border-[#0F766E]',
      btnClass: 'bg-[#0F766E] text-white hover:bg-[#115E59]',
      icon: BookOpen,
    },
  ];

  const redTiles: IconActionTile[] = [
    {
      id: 'r-family',
      title: 'Familiare / Persona cara',
      subtitle: `Chiama o avvisa subito ${defaultLovedOne} o un’amica.`,
      cta: 'Apri contatto',
      iconBg: 'bg-[#DBEAFE]',
      iconColor: 'text-[#1D4ED8]',
      borderColor: 'border-[#1D4ED8]',
      btnClass: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
      icon: Heart,
    },
    {
      id: 'r-doctor',
      title: 'Parla col Medico',
      subtitle: 'Collega al Dr. Marco Bellini (Casa della Comunità).',
      cta: 'Apri collegamento',
      iconBg: 'bg-[#FFE4E6]',
      iconColor: 'text-[#C2310B]',
      borderColor: 'border-[#C2310B]',
      btnClass: 'bg-[#C2310B] text-white hover:bg-[#9E2607]',
      icon: Stethoscope,
    },
    {
      id: 'r-help',
      title: 'Aiuto pratico',
      subtitle: 'Spesa, commissioni o passaggio oggi coi Servizi.',
      cta: 'Chiedi aiuto',
      iconBg: 'bg-[#D1FAE5]',
      iconColor: 'text-[#047857]',
      borderColor: 'border-[#047857]',
      btnClass: 'bg-[#047857] text-white hover:bg-[#065F46]',
      icon: HandHelping,
    },
    {
      id: 'r-112',
      title: 'Emergenza 112',
      subtitle: 'Numeri e istruzioni immediate per urgenze sanitarie.',
      cta: 'Apri istruzioni',
      iconBg: 'bg-[#FEF3C7]',
      iconColor: 'text-[#0F172A]',
      borderColor: 'border-[#0F172A]',
      btnClass: 'bg-[#0F172A] text-[#FBBF24] hover:bg-[#1E293B]',
      icon: ShieldAlert,
    },
  ];

  const activeTiles = mode === 'green' ? greenTiles : mode === 'yellow' ? yellowTiles : redTiles;

  return (
    <main className="mx-auto max-w-[1280px] space-y-5 px-3 py-4 sm:space-y-6 sm:px-6 sm:py-6">
      {/* 1. UNIFIED TOP BAR */}
      <div className="flex flex-col gap-2.5 rounded-2xl border-2 border-[#0F172A]/12 bg-white px-3.5 py-3 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
        <button
          type="button"
          onClick={() => setSection('home')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-[#F8FAFC] px-4 py-1.5 text-xs font-extrabold text-[#0F172A] hover:bg-[#EFF6FF] sm:justify-start"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Torna alla schermata iniziale</span>
        </button>

        <div className="grid grid-cols-3 items-center gap-2 sm:flex sm:flex-wrap">
          <span className="hidden text-xs font-bold text-[#334155] sm:inline">Cambia stato:</span>
          <button
            type="button"
            onClick={() => switchStatusPage('green')}
            className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold sm:min-h-[38px] ${
              mode === 'green'
                ? 'bg-[#047857] text-white'
                : 'border-2 border-[#047857]/30 bg-white text-[#047857]'
            }`}
          >
            Verde
          </button>
          <button
            type="button"
            onClick={() => switchStatusPage('yellow')}
            className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold sm:min-h-[38px] ${
              mode === 'yellow'
                ? 'bg-[#FBBF24] text-[#0F172A]'
                : 'border-2 border-[#D97706]/40 bg-white text-[#92400E]'
            }`}
          >
            Giallo
          </button>
          <button
            type="button"
            onClick={() => switchStatusPage('red')}
            className={`min-h-[44px] rounded-xl px-3 py-1.5 text-xs font-extrabold sm:min-h-[38px] ${
              mode === 'red'
                ? 'bg-[#C2310B] text-white'
                : 'border-2 border-[#C2310B]/30 bg-white text-[#C2310B]'
            }`}
          >
            Rosso
          </button>
        </div>
      </div>

      {/* 2. UNIFIED HERO BANNER */}
      <section className={`rounded-3xl border-2 p-4 shadow-sm sm:p-7 ${bannerConfig.sectionClass}`}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex max-w-3xl items-center gap-3.5 sm:gap-4">
            <div className={`shrink-0 rounded-2xl bg-white p-1 shadow-md ${bannerConfig.ringClass}`}>
              <img
                src="/assets/aistudio/Icona_0ff15107.JPG"
                alt={`Socialiadi stato ${mode}`}
                className="h-14 w-14 rounded-xl object-cover sm:h-16 sm:w-16"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-extrabold sm:px-3 sm:text-xs ${bannerConfig.badgeClass}`}
              >
                {mode === 'green' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                {mode === 'yellow' && <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                {mode === 'red' && <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span className="truncate">{bannerConfig.badgeText}</span>
              </div>
              <h1 className="font-display text-xl font-bold leading-snug sm:text-3xl">{bannerConfig.title}</h1>
              <p className={`text-xs font-medium sm:text-base ${bannerConfig.subtitleClass}`}>
                {bannerConfig.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakText(bannerConfig.listenText)}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold shadow-sm sm:w-auto ${bannerConfig.listenBtnClass}`}
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Ascolta</span>
          </button>
        </div>
      </section>

      {/* 3. IDENTICAL 4-ICON INTUITIVE SELECTOR GRID (2x2 ON MOBILE, 4-COL ON DESKTOP) */}
      <section
        aria-label={`Scegli un'icona per stato ${mode}`}
        className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        {activeTiles.map((tile) => {
          const Icon = tile.icon;
          const isOpen = openTileId === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => selectTile(tile.id)}
              aria-expanded={isOpen}
              className={`group flex flex-col items-center justify-between gap-2.5 rounded-3xl border-[3px] bg-white p-3.5 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 sm:gap-3.5 sm:border-4 sm:p-5 ${
                isOpen ? `${tile.borderColor} ring-4 ring-[#FBBF24]` : tile.borderColor
              }`}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-inner transition-transform group-hover:scale-105 sm:h-20 sm:w-20 sm:rounded-3xl ${tile.iconBg} ${tile.iconColor}`}
              >
                <Icon className="h-7 w-7 sm:h-10 sm:w-10" aria-hidden={true} />
              </div>

              <div className="space-y-0.5 sm:space-y-1">
                <h2 className="font-display text-base font-bold leading-tight text-[#0F172A] sm:text-xl">
                  {tile.title}
                </h2>
                <p className="hidden text-xs font-medium text-[#334155] sm:block">{tile.subtitle}</p>
              </div>

              <span
                className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-extrabold transition-colors sm:px-3.5 sm:text-xs ${tile.btnClass}`}
              >
                <span>{isOpen ? 'Aperto ↓' : tile.cta}</span>
              </span>
            </button>
          );
        })}
      </section>

      <div ref={workspaceRef} />

      {/* LIVE FEEDBACK BANNER */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#047857] bg-[#D1FAE5] px-4 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-sm sm:px-5 sm:py-4"
        >
          <span className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
            <span>{feedback}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="rounded-lg bg-white px-3 py-1 text-xs font-extrabold text-[#047857]"
          >
            OK
          </button>
        </div>
      )}

      {/* ================= 4. INTERACTIVE DRILL-DOWN WORKSPACE ================= */}

      {/* -------- VERDE: 1) ESERCIZI & LINEE GUIDA OMS 2020 -------- */}
      {mode === 'green' && openTileId === 'g-move' && (
        <section className="space-y-5 rounded-3xl border-4 border-[#047857] bg-white p-4 shadow-md sm:space-y-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/15 pb-4 sm:pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#D1FAE5] px-3 py-1 text-xs font-extrabold text-[#047857]">
                <Footprints className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Linee guida OMS / WHO 2020 · Fascia {whoGuideline.title}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F172A] sm:text-3xl">
                Esercizi guidati e sicuri per {activeCitizen.firstName} ({activeCitizen.declaredMinutesWeek} min questa settimana)
              </h2>
              <p className="text-xs font-medium text-[#334155] sm:text-sm">
                <strong>Obiettivo OMS:</strong> {whoGuideline.aerobicTarget} ·{' '}
                <strong>Forza & Equilibrio:</strong> {whoGuideline.strengthBalanceTarget}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSection('life');
                setLifeTab('movimento');
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border-2 border-[#047857] px-4 py-2 text-xs font-extrabold text-[#047857] hover:bg-[#ECFDF5] sm:w-auto"
            >
              <span>Apri tutte le 34 schede in LIFE →</span>
            </button>
          </div>

          {/* Filter by Motor Category */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:pb-0">
            <span className="shrink-0 text-xs font-extrabold text-[#334155]">Filtra:</span>
            {(['Tutte', 'Resistenza', 'Forza', 'Equilibrio', 'Coordinazione', 'Mobilità'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setExerciseCat(cat);
                    const next = MOTOR_EXERCISES.find(
                      (ex) =>
                        ex.targetGroups.includes(activeCitizen.whoGroup) &&
                        (cat === 'Tutte' || ex.category === cat)
                    );
                    if (next) setSelectedExercise(next);
                  }}
                  className={`min-h-[42px] rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap shrink-0 ${
                    exerciseCat === cat
                      ? 'bg-[#047857] text-white'
                      : 'border-2 border-[#047857]/25 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* List of exercises */}
            <div className="max-h-[290px] space-y-2.5 overflow-y-auto pr-1 sm:max-h-[460px] lg:col-span-5">
              {matchingExercises.map((ex) => {
                const isSelected = selectedExercise?.id === ex.id;
                const isDone = completedExerciseIds.includes(ex.id);
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExercise(ex)}
                    className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#047857] bg-[#ECFDF5] shadow-sm'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#047857]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span className="text-[#047857]">
                        {ex.category} · {ex.durationMin} min · {ex.intensity}
                      </span>
                      {isDone && (
                        <span className="rounded bg-[#047857] px-2 py-0.5 text-[10px] text-white">
                          Svolto ✓
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-[#0F172A]">{ex.title}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#334155]">{ex.repetitions}</p>
                  </button>
                );
              })}
            </div>

            {/* Selected Exercise Full Guideline Sheet */}
            {selectedExercise && (
              <div className="flex flex-col justify-between space-y-5 rounded-3xl border-2 border-[#047857]/30 bg-[#F8FAFC] p-6 lg:col-span-7">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-lg bg-[#047857] px-2.5 py-1 text-xs font-extrabold text-white">
                        {selectedExercise.category} · {selectedExercise.setting}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                        {selectedExercise.title}
                      </h3>
                      <p className="text-xs font-bold text-[#1D4ED8]">
                        Fonte scientifica: {selectedExercise.evidenceSourceLabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          `${selectedExercise.title}. ${selectedExercise.repetitions}. ${selectedExercise.instructions.join(' ')}`
                        )
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 border-[#047857]/30 bg-white px-3 py-1.5 text-xs font-extrabold text-[#047857]"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      <span>Ascolta guida</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3 text-xs">
                      <p className="font-extrabold text-[#047857]">Dosaggio e durata</p>
                      <p className="mt-0.5 font-semibold text-[#0F172A]">
                        {selectedExercise.repetitions} ({selectedExercise.durationMin} min)
                      </p>
                    </div>
                    <div className="rounded-xl bg-white p-3 text-xs">
                      <p className="font-extrabold text-[#047857]">Materiale necessario</p>
                      <p className="mt-0.5 font-semibold text-[#0F172A]">
                        {selectedExercise.materials.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white p-4">
                    <p className="text-xs font-extrabold uppercase text-[#047857]">
                      Come si esegue passo dopo passo:
                    </p>
                    <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm font-medium text-[#0F172A]">
                      {selectedExercise.instructions.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                    <div className="rounded-xl border border-[#1D4ED8]/25 bg-[#EFF6FF] p-3">
                      <p className="font-extrabold text-[#1D4ED8]">Adattamento inclusivo</p>
                      <p className="mt-0.5 font-medium text-[#0F172A]">
                        {selectedExercise.adaptations}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#C2310B]/25 bg-[#FFF1F2] p-3">
                      <p className="font-extrabold text-[#C2310B]">Precauzioni di sicurezza</p>
                      <p className="mt-0.5 font-medium text-[#0F172A]">
                        {selectedExercise.precautions}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addMovementLog({
                      citizenId: activeCitizen.id,
                      date: 'Oggi (Demo)',
                      activityTitle: selectedExercise.title,
                      minutes: selectedExercise.durationMin,
                      intensity: selectedExercise.intensity,
                      category: selectedExercise.category,
                      withOthers: true,
                    });
                    setCompletedExerciseIds((prev) =>
                      Array.from(new Set([...prev, selectedExercise.id]))
                    );
                    const msg = `Esercizio completato! "${selectedExercise.title}" aggiunto al diario di ${activeCitizen.firstName} (+${selectedExercise.durationMin} min).`;
                    setFeedback(msg);
                    speakText(msg);
                  }}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#047857] px-6 py-3 text-base font-extrabold text-white shadow-sm hover:bg-[#065F46]"
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>
                    Segna «{selectedExercise.title}» svolto (+{selectedExercise.durationMin} min)
                  </span>
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* -------- VERDE: 2) MANGIAMO BENE -------- */}
      {mode === 'green' && openTileId === 'g-food' && (
        <section className="space-y-5 rounded-3xl border-4 border-[#9D174D] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#9D174D]/15 pb-4">
            <div>
              <p className="text-xs font-extrabold uppercase text-[#9D174D]">
                Educazione Alimentare CREA & ISS (non dieta clinica)
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Scegli un’iniziativa a tavola da fare insieme
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setSection('life');
                setLifeTab('a_tavola');
              }}
              className="text-xs font-extrabold text-[#9D174D] underline"
            >
              Apri tutta la sezione A Tavola →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {TAVOLA_ACTIVITIES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#9D174D]/25 bg-[#FDF2F8] p-5"
              >
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#9D174D]">{item.duration}</span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">{item.title}</h3>
                  <p className="text-xs font-medium text-[#334155]">{item.description}</p>
                  <p className="pt-1 text-xs font-bold text-[#047857]">
                    Insieme: {item.intergenerationalRole}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    rescheduleMeeting(activeCitizen.id, 'Oggi · A tavola', item.title);
                    setFeedback(`Attività "${item.title}" fissata oggi per ${activeCitizen.firstName}!`);
                  }}
                  className="mt-4 min-h-[42px] w-full rounded-xl bg-[#9D174D] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#831843]"
                >
                  Organizza oggi in compagnia
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* -------- VERDE: 3) INVITA UN AMICO -------- */}
      {mode === 'green' && openTileId === 'g-invite' && (
        <section className="space-y-5 rounded-3xl border-4 border-[#1D4ED8] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Invita subito un vicino, familiare o giovane
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Genera un codice invito valido 7 giorni e aggiungilo alla tua rete.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSection('link')}
              className="text-xs font-extrabold text-[#1D4ED8] underline"
            >
              Apri tutto LINK & Banca del Tempo →
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const target = inviteName.trim() || 'Marco (Vicino)';
              const token = quickAddCircleInvite(activeCitizen.id, target, inviteRelation);
              setInviteName('');
              setFeedback(`Invito creato per ${target} (${inviteRelation})! Codice: ${token.code}`);
            }}
            className="flex flex-col gap-3 rounded-2xl border-2 border-[#1D4ED8]/25 bg-[#EFF6FF] p-4 sm:flex-row sm:flex-wrap sm:p-5"
          >
            <input
              type="text"
              aria-label="Nome della persona da invitare"
              placeholder="Nome (es. Marco o Giulia)"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              className="min-h-[46px] w-full flex-1 rounded-xl border-2 border-[#1D4ED8]/30 bg-white px-4 text-sm font-semibold sm:min-w-[200px]"
            />
            <select
              aria-label="Ruolo"
              value={inviteRelation}
              onChange={(e) => setInviteRelation(e.target.value as CircleMember['roleLabel'])}
              className="min-h-[46px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-white px-3 text-sm font-bold sm:w-auto"
            >
              <option value="Vicino">Vicino di casa</option>
              <option value="Familiare">Familiare</option>
              <option value="Giovane">Giovane / Nipote</option>
              <option value="Volontario">Volontario</option>
            </select>
            <button
              type="submit"
              className="min-h-[46px] w-full rounded-xl bg-[#1D4ED8] px-6 py-2 text-sm font-extrabold text-white hover:bg-[#1E40AF] sm:w-auto"
            >
              Crea invito ora
            </button>
          </form>
        </section>
      )}

      {/* -------- VERDE: 4) GRUPPI VICINI -------- */}
      {mode === 'green' && openTileId === 'g-group' && (
        <section className="space-y-4 rounded-3xl border-4 border-[#0F766E] bg-white p-6 shadow-md sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Gruppi reali vicino a {activeCitizen.firstName} ({activeCitizen.zone})
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {territorialOrgs.map((org) => {
              const joined = org.joinedCitizenIds.includes(activeCitizen.id);
              return (
                <div
                  key={org.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0F766E]/25 bg-[#F0FDFA] p-4"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#0F766E]">
                      {org.zone} · {org.schedule}
                    </p>
                    <p className="font-display text-lg font-bold text-[#0F172A]">{org.name}</p>
                    <p className="text-xs font-medium text-[#334155]">{org.activityTitle}</p>
                  </div>
                  <button
                    type="button"
                    disabled={joined}
                    onClick={() => {
                      joinTerritorialOrg(org.id, activeCitizen.id);
                      setFeedback(`Iscritta al gruppo "${org.name}"! Ti aspettano.`);
                    }}
                    className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-extrabold ${
                      joined
                        ? 'bg-[#D1FAE5] text-[#047857]'
                        : 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                    }`}
                  >
                    {joined ? 'Iscritto ✓' : 'Partecipo anch’io'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* -------- GIALLO: 1) RICETTA & AMICO A TAVOLA (ALIMENTAZIONE IN COMPAGNIA) -------- */}
      {mode === 'yellow' && openTileId === 'y-food' && (
        <section className="space-y-6 rounded-3xl border-4 border-[#9D174D] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#9D174D]/15 pb-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#FCE7F3] px-3 py-1 text-xs font-extrabold text-[#9D174D]">
                <ChefHat className="h-4 w-4" aria-hidden="true" />
                <span>Modalità Ricetta & Amico · CREA / ISS (non dieta clinica)</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Scegli una ricetta facile e invita un amico a mangiarla insieme!
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setSection('life');
                setLifeTab('a_tavola');
              }}
              className="rounded-xl border-2 border-[#9D174D] px-4 py-2 text-xs font-extrabold text-[#9D174D] hover:bg-[#FDF2F8]"
            >
              Apri A Tavola completo →
            </button>
          </div>

          {/* Recipe Picker Tabs */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_RECIPES.map((rec) => {
              const active = selectedRecipe.id === rec.id;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => setSelectedRecipe(rec)}
                  className={`rounded-2xl border-2 p-4 text-left transition-all ${
                    active
                      ? 'border-[#9D174D] bg-[#FDF2F8] shadow-sm'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#9D174D]/50'
                  }`}
                >
                  <p className="text-xs font-extrabold text-[#9D174D]">
                    {rec.time} · {rec.tag}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                    {rec.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Recipe Steps + Invite a Friend Panel */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-3xl border-2 border-[#9D174D]/25 bg-[#FDF2F8] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                  {selectedRecipe.title}
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      `Ricetta: ${selectedRecipe.title}. Ingredienti: ${selectedRecipe.ingredients.join(', ')}. Preparazione: ${selectedRecipe.steps.join(' ')}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#9D174D]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Ascolta ricetta</span>
                </button>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase text-[#9D174D]">Ingredienti semplici:</p>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {selectedRecipe.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#0F172A] shadow-xs"
                    >
                      • {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-extrabold uppercase text-[#9D174D]">
                  In 3 passi insieme:
                </p>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm font-medium text-[#0F172A]">
                  {selectedRecipe.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>

              <p className="text-xs font-bold text-[#047857]">{selectedRecipe.guidelineNote}</p>
            </div>

            {/* Con chi vuoi cucinare / mangiare oggi? */}
            <div className="flex flex-col justify-between space-y-4 rounded-3xl border-2 border-[#1D4ED8]/30 bg-[#EFF6FF] p-6 lg:col-span-5">
              <div className="space-y-3">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                  Con chi la prepari o la mangi oggi?
                </p>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  Invita un amico o un’amica a tavola
                </h3>

                <div className="space-y-2">
                  {[
                    'Mario R. (76 anni · Giallo oggi)',
                    'Anna Verdi (45 anni · Amica e vicina)',
                    'Luca Conti (22 anni · Nipote)',
                    'Altra persona (scrivi nome)',
                  ].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setRecipeFriend(opt)}
                      className={`flex w-full items-center justify-between rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-extrabold ${
                        recipeFriend === opt
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-[#1D4ED8]/25 bg-white text-[#0F172A]'
                      }`}
                    >
                      <span>{opt}</span>
                      {recipeFriend === opt && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  ))}
                </div>

                {recipeFriend === 'Altra persona (scrivi nome)' && (
                  <input
                    type="text"
                    placeholder="Nome amico/a (es. Carla)"
                    value={customFriendName}
                    onChange={(e) => setCustomFriendName(e.target.value)}
                    className="min-h-[42px] w-full rounded-xl border-2 border-[#1D4ED8]/40 bg-white px-3 text-sm font-semibold"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosenFriend =
                    recipeFriend === 'Altra persona (scrivi nome)'
                      ? customFriendName.trim() || 'Amico di quartiere'
                      : recipeFriend;
                  rescheduleMeeting(
                    activeCitizen.id,
                    'Oggi · A tavola insieme',
                    `${selectedRecipe.title} con ${chosenFriend}`
                  );
                  confirmSocialiadiMeeting(
                    activeCitizen.id,
                    `${selectedRecipe.title} con ${chosenFriend}`,
                    25,
                    ['partecipazione', 'reciprocita', 'collaborazione']
                  );
                  const msg = `Invito inviato a ${chosenFriend} per preparare "${selectedRecipe.title}" insieme oggi!`;
                  setFeedback(msg);
                  speakText(msg);
                }}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-[#9D174D] px-5 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#831843]"
              >
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Invita e organizza a tavola oggi!</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* -------- GIALLO: 2) KEEP IN TOUCH CON MARIO -------- */}
      {mode === 'yellow' && openTileId === 'y-keep' && (
        <section className="space-y-5 rounded-3xl border-4 border-[#1D4ED8] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1D4ED8]/15 pb-4">
            <div>
              <span className="inline-block rounded-lg bg-[#DBEAFE] px-3 py-1 text-xs font-extrabold text-[#1D4ED8]">
                Match automatico Keep in touch · {activeCitizen.zone}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                Mario R. (76 anni) ha scelto anche lui il Giallo oggi!
              </h2>
            </div>
            <span className="rounded-xl bg-[#FEF3C7] px-3 py-1.5 text-xs font-extrabold text-[#92400E]">
              A 5 minuti a piedi da te
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border-2 border-[#FBBF24] bg-[#FEFCE8] p-5">
              <p className="text-xs font-extrabold text-[#92400E]">Messaggio di Mario oggi:</p>
              <p className="font-display text-lg font-bold text-[#0F172A]">
                «Oggi sono indeciso su cosa fare: mi piacerebbe fare due chiacchiere o prendere un
                caffè insieme in quartiere!»
              </p>

              {keepInTouchStage === 'replied' && (
                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] p-3.5 text-sm font-bold text-[#047857]">
                  Risposta di Mario adesso: «Che bello sentirti! Ti aspetto alle 16:30 alla panchina
                  del parco oppure chiamami pure quando vuoi!»
                </div>
              )}
            </div>

            <div className="space-y-3">
              <label htmlFor="kit-msg" className="block text-xs font-extrabold text-[#1D4ED8]">
                Scegli o scrivi il tuo messaggio per Mario:
              </label>
              <input
                id="kit-msg"
                type="text"
                value={keepInTouchMsg}
                onChange={(e) => setKeepInTouchMsg(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-[#F8FAFC] px-3 text-sm font-semibold"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setKeepInTouchStage('sent');
                    rescheduleMeeting(
                      activeCitizen.id,
                      'Oggi · Keep in touch',
                      `Caffè o chiamata con Mario R. — "${keepInTouchMsg}"`
                    );
                    setFeedback('Keep in touch inviato a Mario! Puoi simulare la sua risposta qui accanto.');
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-extrabold text-white hover:bg-[#1E40AF]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Invia «Keep in touch» a Mario</span>
                </button>

                {keepInTouchStage === 'sent' && (
                  <button
                    type="button"
                    onClick={() => {
                      setKeepInTouchStage('replied');
                      setFeedback('Mario ha risposto! Incontro confermato alle 16:30.');
                    }}
                    className="min-h-[46px] rounded-xl bg-[#047857] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#065F46]"
                  >
                    Simula risposta di Mario ✓
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* -------- GIALLO: 3) VOCE AMICA & 4) CIRCOLO -------- */}
      {mode === 'yellow' && openTileId === 'y-call' && (
        <section className="space-y-4 rounded-3xl border-4 border-[#047857] bg-white p-6 shadow-md sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Senti subito {defaultLovedOne}
          </h2>
          <p className="text-sm font-medium text-[#334155]">
            Basta una telefonata di 10 minuti o un caffè breve per cambiare giornata.
          </p>
          <button
            type="button"
            onClick={() => {
              rescheduleMeeting(activeCitizen.id, 'Oggi · Pomeriggio', `Chiamata o caffè con ${defaultLovedOne}`);
              setFeedback(`Avviso inviato a ${defaultLovedOne}: ti chiamerà o passerà oggi!`);
            }}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#047857] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#065F46]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Invia avviso a {defaultLovedOne} adesso</span>
          </button>
        </section>
      )}

      {mode === 'yellow' && openTileId === 'y-club' && (
        <section className="space-y-4 rounded-3xl border-4 border-[#0F766E] bg-white p-6 shadow-md sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Luoghi accoglienti vicino a te oggi (senza impegno)
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {territorialOrgs.slice(0, 2).map((org) => (
              <div
                key={org.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0F766E]/25 bg-[#F0FDFA] p-4"
              >
                <div>
                  <p className="text-xs font-extrabold text-[#0F766E]">{org.schedule}</p>
                  <p className="font-display text-lg font-bold text-[#0F172A]">{org.name}</p>
                  <p className="text-xs text-[#334155]">{org.activityTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    joinTerritorialOrg(org.id, activeCitizen.id);
                    setFeedback(`Posto riservato a "${org.name}"! Ti aspettano.`);
                  }}
                  className="min-h-[42px] rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#115E59]"
                >
                  Partecipo oggi
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* -------- ROSSO: 1) SIMULAZIONE CONTATTO FAMILIARE O PERSONA CARA -------- */}
      {mode === 'red' && openTileId === 'r-family' && (
        <section className="space-y-6 rounded-3xl border-4 border-[#1D4ED8] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#1D4ED8]/15 pb-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-[#DBEAFE] px-3 py-1 text-xs font-extrabold text-[#1D4ED8]">
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>Contatto diretto Familiare o Persona cara</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                Chiama o avvisa subito chi ti vuole bene
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSection('link')}
              className="rounded-xl border-2 border-[#1D4ED8] px-4 py-2 text-xs font-extrabold text-[#1D4ED8] hover:bg-[#EFF6FF]"
            >
              Apri tutto il mio Cerchio →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Choose Person + Method + Quick Message */}
            <div className="space-y-4 lg:col-span-7">
              <div>
                <p className="text-xs font-extrabold uppercase text-[#334155]">
                  1. Scegli chi vuoi sentire adesso:
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {contactOptions.map((person) => (
                    <button
                      key={person}
                      type="button"
                      onClick={() => {
                        setSelectedRedContact(person);
                        setRedSimStage('idle');
                      }}
                      className={`flex items-center justify-between rounded-xl border-2 px-3.5 py-3 text-left text-xs font-extrabold ${
                        selectedRedContact === person
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      <span>{person}</span>
                      {selectedRedContact === person && (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase text-[#334155]">
                  2. Come preferisci metterti in contatto?
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(['Chiamata vocale', 'Passa da me', 'Messaggio rapido'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setRedContactMethod(m)}
                      className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-extrabold ${
                        redContactMethod === m
                          ? 'bg-[#047857] text-white'
                          : 'border-2 border-[#CBD5E1] bg-white text-[#334155]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="red-family-msg" className="block text-xs font-extrabold uppercase text-[#334155]">
                  3. Cosa vuoi dire?
                </label>
                <input
                  id="red-family-msg"
                  type="text"
                  value={redCustomMessage}
                  onChange={(e) => setRedCustomMessage(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-[#F8FAFC] px-3 text-sm font-semibold"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setRedSimStage('sent');
                  updateCitizenOrgState(
                    activeCitizen.id,
                    'red',
                    `[${redContactMethod}] verso ${selectedRedContact}: ${redCustomMessage}`
                  );
                  const msg = `Richiesta (${redContactMethod}) inviata subito a ${selectedRedContact}!`;
                  setFeedback(msg);
                  speakText(msg);
                }}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-6 py-3 text-base font-extrabold text-white shadow-md hover:bg-[#1E40AF]"
              >
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
                <span>Invia {redContactMethod.toLowerCase()} a {selectedRedContact}</span>
              </button>
            </div>

            {/* Right: Live Working Status & Simulated Reply Loop */}
            <div className="flex flex-col justify-between space-y-4 rounded-3xl border-2 border-[#1D4ED8]/25 bg-[#EFF6FF] p-5 lg:col-span-5">
              <div className="space-y-3">
                <p className="text-xs font-extrabold uppercase text-[#1D4ED8]">
                  Stato del contatto in tempo reale
                </p>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center gap-2.5 rounded-xl bg-white p-3 font-bold text-[#0F172A]">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        redSimStage !== 'idle' ? 'bg-[#047857]' : 'bg-[#CBD5E1]'
                      }`}
                    />
                    <span>1. Segnale pronto verso {selectedRedContact}</span>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-white p-3 font-bold text-[#0F172A]">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        redSimStage === 'sent' || redSimStage === 'answered'
                          ? 'bg-[#047857]'
                          : 'bg-[#CBD5E1]'
                      }`}
                    />
                    <span>
                      {redSimStage === 'idle'
                        ? '2. In attesa di invio...'
                        : `2. Avviso recapitato a ${selectedRedContact}!`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl bg-white p-3 font-bold text-[#0F172A]">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        redSimStage === 'answered' ? 'bg-[#047857]' : 'bg-[#CBD5E1]'
                      }`}
                    />
                    <span>
                      {redSimStage === 'answered'
                        ? `3. ${selectedRedContact} ha risposto: "Ti sto chiamando / arrivo da te ora!"`
                        : '3. Conferma o risposta del familiare'}
                    </span>
                  </div>
                </div>
              </div>

              {redSimStage === 'sent' && (
                <button
                  type="button"
                  onClick={() => {
                    setRedSimStage('answered');
                    rescheduleMeeting(
                      activeCitizen.id,
                      'Adesso · Contatto familiare',
                      `${selectedRedContact} sta chiamando / passando`
                    );
                    setFeedback(
                      `Risposta ricevuta da ${selectedRedContact}: «Stai tranquilla ${activeCitizen.firstName}, ti chiamo subito e passo a trovarti!»`
                    );
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#065F46]"
                >
                  <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                  <span>Simula risposta immediata di {selectedRedContact} ✓</span>
                </button>
              )}

              {redSimStage === 'answered' && (
                <div className="rounded-xl border-2 border-[#047857] bg-[#D1FAE5] p-3 text-xs font-extrabold text-[#047857]">
                  Contatto completato! Il diario CARE di {activeCitizen.firstName} è stato aggiornato.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* -------- ROSSO: 2) MEDICO / CASA DELLA COMUNITÀ -------- */}
      {mode === 'red' && openTileId === 'r-doctor' && (
        <section className="space-y-4 rounded-3xl border-4 border-[#C2310B] bg-white p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Collega subito al Dr. Marco Bellini (Casa della Comunità)
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Invia una segnalazione rapida per orientamento o ricontatto medico sicuro.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSection('health_hub');
                setHealthTab('raccordo');
              }}
              className="text-xs font-extrabold text-[#C2310B] underline"
            >
              Apri Health Hub →
            </button>
          </div>
          <input
            type="text"
            aria-label="Nota per il medico"
            value={redMedicalNote}
            onChange={(e) => setRedMedicalNote(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border-2 border-[#C2310B]/30 bg-[#F8FAFC] px-3 text-sm font-semibold"
          />
          <button
            type="button"
            onClick={() => {
              createReferral({
                citizenId: activeCitizen.id,
                citizenName: `${activeCitizen.firstName} ${activeCitizen.lastNameInitial}`,
                fromRole: 'ASCOLTAMI Stato Rosso (Cittadino)',
                toRole: 'Dr. Marco Bellini — Casa della Comunità',
                pathwayType: 'Percorso motorio supervisionato',
                summaryNote: redMedicalNote,
                requiresAuthorization: true,
                authorizedByCitizen: true,
                state: 'Inoltro',
                assignedReferent: 'Dr. Marco Bellini',
              });
              setFeedback(`Segnalazione inviata al Dr. Marco Bellini per ${activeCitizen.firstName}!`);
            }}
            className="min-h-[48px] rounded-xl bg-[#C2310B] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#9E2607]"
          >
            Invia al Medico adesso
          </button>
        </section>
      )}

      {/* -------- ROSSO: 3) AIUTO PRATICO & 4) 112 -------- */}
      {mode === 'red' && openTileId === 'r-help' && (
        <section className="space-y-4 rounded-3xl border-4 border-[#047857] bg-white p-6 shadow-md sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">
            Aiuto pratico in giornata (Coach & Servizi Sociali)
          </h2>
          <p className="text-sm font-medium text-[#334155]">
            Attiva Elena Marchetti e Francesca Neri per spesa, accompagnamento o consegna rapida.
          </p>
          <div className="flex flex-wrap gap-3">
            {['Spesa e farmacia a domicilio', 'Accompagnamento a piedi', 'Visita breve di controllo'].map(
              (helpType) => (
                <button
                  key={helpType}
                  type="button"
                  onClick={() => {
                    updateCitizenOrgState(activeCitizen.id, 'red', helpType);
                    createReferral({
                      citizenId: activeCitizen.id,
                      citizenName: `${activeCitizen.firstName} ${activeCitizen.lastNameInitial}`,
                      fromRole: 'ASCOLTAMI Stato Rosso',
                      toRole: 'Servizi Sociali (Francesca Neri)',
                      pathwayType: 'Attività intergenerazionale',
                      summaryNote: helpType,
                      requiresAuthorization: true,
                      authorizedByCitizen: true,
                      state: 'Contatto',
                      assignedReferent: 'Francesca Neri & Elena Marchetti',
                    });
                    setFeedback(`Richiesta "${helpType}" presa in carico per oggi!`);
                  }}
                  className="min-h-[44px] rounded-xl bg-[#047857] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#065F46]"
                >
                  {helpType}
                </button>
              )
            )}
          </div>
        </section>
      )}

      {mode === 'red' && openTileId === 'r-112' && (
        <section className="space-y-3 rounded-3xl border-4 border-[#0F172A] bg-[#FEF3C7] p-6 shadow-md sm:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-7 w-7 text-[#0F172A]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              In caso di emergenza medica, chiama subito il 112
            </h2>
          </div>
          <p className="text-sm font-bold text-[#0F172A]">
            ASCOLTAMI non è un dispositivo medico, di sorveglianza o di telesoccorso: per dolore al
            petto, difficoltà respiratorie o cadute gravi chiama immediatamente il Numero Unico di
            Emergenza 112.
          </p>
        </section>
      )}

      {/* 5. COMPACT FOOTER LINKS FOR FULL SECTIONS */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 px-5 py-3.5 text-xs font-extrabold shadow-sm">
        <span className="text-[#334155]">Esplora le sezioni complete:</span>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setSection('care')}
            className="inline-flex items-center gap-1 text-[#C2310B] hover:underline"
          >
            <span>ASCOLTAMI & Scheda A4</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('life');
              setLifeTab('socialiadi');
            }}
            className="inline-flex items-center gap-1 text-[#047857] hover:underline"
          >
            <span>LIFE (32 Giochi · 34 Esercizi · Tavola)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSection('link')}
            className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
          >
            <span>LINK (Rete & Banca del Tempo)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSection('community_hub')}
            className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
          >
            <span>Community Hub</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
