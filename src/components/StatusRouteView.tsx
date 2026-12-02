import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  Dumbbell,
  Heart,
  PhoneCall,
  Sparkles,
  Stethoscope,
  UserPlus,
  Users,
  Utensils,
  Volume2,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CircleMember, OrganizationalState } from '../types';

interface StatusRouteViewProps {
  mode: OrganizationalState;
}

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
    quickAddCircleInvite,
    joinTerritorialOrg,
    territorialOrgs,
    createReferral,
    updateCitizenOrgState,
    speakText,
  } = useAppState();

  const [feedback, setFeedback] = useState<string | null>(null);
  const [inviteName, setInviteName] = useState('');
  const [inviteRelation, setInviteRelation] = useState<CircleMember['roleLabel']>('Vicino');
  const [keepInTouchSent, setKeepInTouchSent] = useState(false);
  const [redNote, setRedNote] = useState('Vorrei parlare con qualcuno di fiducia o risolvere un bisogno pratico.');

  const currentPact = pacts[activeCitizen.id];
  const myLovedOne =
    currentPact?.contacts?.[0]?.name ||
    circleMembers.find((m) => m.citizenId === activeCitizen.id && m.roleLabel === 'Familiare')
      ?.name ||
    activeCitizen.networkCoordinatorName;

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
    setFeedback(null);
    setKeepInTouchSent(false);
  };

  const bannerConfig = {
    green: {
      sectionClass: 'border-[#047857] bg-[#047857] text-white',
      ringClass: 'ring-4 ring-[#34D399]',
      badgeClass: 'bg-white/20 text-white',
      badgeText: `Socialiadi · Stato Verde · ${activeCitizen.firstName} sta bene!`,
      title: 'Ottimo! Scegli subito cosa fare oggi',
      subtitle:
        'Tre opzioni immediate fuori dallo schermo: movimento, buona tavola o invitare qualcuno vicino.',
      subtitleClass: 'text-[#ECFDF5]',
      listenText: `${activeCitizen.firstName} sta bene! Scegli tra un gioco di movimento, la tavola mediterranea o invitare un amico.`,
      listenBtnClass: 'bg-white text-[#047857] hover:bg-[#ECFDF5]',
    },
    yellow: {
      sectionClass: 'border-[#D97706] bg-[#FBBF24] text-[#0F172A]',
      ringClass: 'ring-4 ring-[#0F172A]',
      badgeClass: 'bg-[#0F172A] text-[#FBBF24]',
      badgeText: `Socialiadi · Stato Giallo · Indecisa? Compagnia subito`,
      title: `${activeCitizen.firstName}, non restare nel dubbio: scegli al volo`,
      subtitle:
        'Anche altre persone oggi cercano compagnia: avvia subito un «Keep in touch», senti un amico o unisciti a un gruppo.',
      subtitleClass: 'text-[#0F172A]',
      listenText: `Ciao ${activeCitizen.firstName}. Anche Mario oggi ha lo stesso stato giallo e cerca compagnia! Puoi avviare Keep in touch con un clic.`,
      listenBtnClass: 'bg-[#0F172A] text-white hover:bg-[#1E293B]',
    },
    red: {
      sectionClass: 'border-[#C2310B] bg-[#C2310B] text-white',
      ringClass: 'ring-4 ring-[#FCA5A5]',
      badgeClass: 'bg-white text-[#C2310B]',
      badgeText: `Socialiadi · Stato Rosso · Supporto rapido`,
      title: `${activeCitizen.firstName}, chi vuoi sentire subito?`,
      subtitle:
        'Scegli in un tocco: parla con un familiare o persona cara, collega il medico o attiva un aiuto pratico in giornata.',
      subtitleClass: 'text-[#FFEDD5]',
      listenText: `${activeCitizen.firstName}, puoi subito chiamare un familiare o persona cara, collegarti al medico o richiedere supporto pratico. Per emergenze mediche chiama il 112.`,
      listenBtnClass: 'bg-white text-[#C2310B] hover:bg-[#FFEDD5]',
    },
  }[mode];

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6">
      {/* 1. UNIFIED TOP NAVIGATION & SEMAFORO SWITCHER */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#0F172A]/12 bg-white px-4 py-3 shadow-sm">
        <button
          type="button"
          onClick={() => setSection('home')}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-[#F8FAFC] px-4 py-1.5 text-xs font-extrabold text-[#0F172A] hover:bg-[#EFF6FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Torna alla schermata iniziale</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#334155]">Semaforo:</span>
          <button
            type="button"
            onClick={() => switchStatusPage('green')}
            className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-extrabold ${
              mode === 'green'
                ? 'bg-[#047857] text-white'
                : 'border-2 border-[#047857]/30 bg-white text-[#047857]'
            }`}
          >
            Verde · Sto bene
          </button>
          <button
            type="button"
            onClick={() => switchStatusPage('yellow')}
            className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-extrabold ${
              mode === 'yellow'
                ? 'bg-[#FBBF24] text-[#0F172A]'
                : 'border-2 border-[#D97706]/40 bg-white text-[#92400E]'
            }`}
          >
            Giallo · Compagnia
          </button>
          <button
            type="button"
            onClick={() => switchStatusPage('red')}
            className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-extrabold ${
              mode === 'red'
                ? 'bg-[#C2310B] text-white'
                : 'border-2 border-[#C2310B]/30 bg-white text-[#C2310B]'
            }`}
          >
            Rosso · Ho bisogno
          </button>
        </div>
      </div>

      {/* 2. UNIFIED COLORED HERO BANNER (IDENTICAL STRUCTURE FOR ALL 3 STATES) */}
      <section className={`rounded-3xl border-2 p-6 shadow-sm sm:p-8 ${bannerConfig.sectionClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex max-w-3xl flex-wrap items-center gap-4">
            <div className={`rounded-2xl bg-white p-1 shadow-md ${bannerConfig.ringClass}`}>
              <img
                src="/assets/aistudio/Icona_0ff15107.JPG"
                alt={`Socialiadi stato ${mode}`}
                className="h-16 w-16 rounded-xl object-cover"
              />
            </div>

            <div className="space-y-1.5">
              <div
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1 text-xs font-extrabold ${bannerConfig.badgeClass}`}
              >
                {mode === 'green' && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                {mode === 'yellow' && <Clock className="h-4 w-4" aria-hidden="true" />}
                {mode === 'red' && <AlertCircle className="h-4 w-4" aria-hidden="true" />}
                <span>{bannerConfig.badgeText}</span>
              </div>
              <h1 className="font-display text-3xl font-bold sm:text-4xl">{bannerConfig.title}</h1>
              <p className={`text-base font-medium ${bannerConfig.subtitleClass}`}>
                {bannerConfig.subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {mode === 'red' && (
              <div className="rounded-2xl border-2 border-[#FBBF24] bg-[#0F172A] px-4 py-2.5 text-xs font-bold text-white">
                <p className="text-[#FBBF24]">EMERGENZA MEDICA?</p>
                <p className="text-sm font-extrabold">Chiama subito il 112</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => speakText(bannerConfig.listenText)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold shadow-sm ${bannerConfig.listenBtnClass}`}
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Ascolta</span>
            </button>
          </div>
        </div>
      </section>

      {/* LIVE FEEDBACK BANNER */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#047857] bg-[#D1FAE5] px-5 py-4 text-sm font-extrabold text-[#0F172A] shadow-sm"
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

      {/* 3. IDENTICAL 3-COLUMN ACTION GRID FOR ALL 3 STATES */}
      {mode === 'green' && (
        <section aria-label="Azioni Stato Verde" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Movimento & Giochi */}
          <article className="flex flex-col justify-between rounded-3xl border-4 border-[#047857] bg-white p-6 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#047857]">
                <Dumbbell className="h-4 w-4" aria-hidden="true" />
                <span>Opzione 1 · Movimento</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Gioco attivo fuori dallo schermo
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Proposta pronta oggi: <strong>«Caccia ai 5 Colori nel Cortile»</strong> (20 min) con
                nipoti o vicini di casa.
              </p>
              <div className="rounded-xl bg-[#ECFDF5] p-3 text-xs font-bold text-[#047857]">
                +20 min di movimento · +3 Medaglie cooperative
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  confirmSocialiadiMeeting(
                    activeCitizen.id,
                    'Caccia ai 5 Colori nel Cortile',
                    20,
                    ['movimento', 'partecipazione', 'collaborazione']
                  );
                  setFeedback(
                    `Fantastico! "Caccia ai 5 Colori nel Cortile" registrato per ${activeCitizen.firstName} (+20 min!).`
                  );
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#065F46]"
              >
                Fai questa attività oggi!
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('socialiadi');
                }}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#047857] hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vedi tutti i 32 giochi e 34 esercizi →</span>
              </button>
            </div>
          </article>

          {/* Card 2: A Tavola */}
          <article className="flex flex-col justify-between rounded-3xl border-2 border-[#9D174D] bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#9D174D]">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Opzione 2 · A tavola insieme</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Mangiamo bene in compagnia
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Organizza al volo un <strong>Piatto Unico Mediterraneo Condiviso</strong> con verdure
                di stagione, legumi e cereali integrali.
              </p>
              <div className="rounded-xl bg-[#FDF2F8] p-3 text-xs font-bold text-[#9D174D]">
                Convivialità e educazione alimentare (CREA / ISS)
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  rescheduleMeeting(
                    activeCitizen.id,
                    'Oggi · Pranzo',
                    'Piatto Unico Mediterraneo Condiviso'
                  );
                  setFeedback('Pranzo conviviale confermato in agenda per oggi!');
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#9D174D] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#831843]"
              >
                Organizza a tavola oggi!
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('a_tavola');
                }}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#9D174D] hover:underline"
              >
                <span>Apri idee A Tavola →</span>
              </button>
            </div>
          </article>

          {/* Card 3: Invita o Gruppi */}
          <article className="flex flex-col justify-between rounded-3xl border-2 border-[#1D4ED8] bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D4ED8]">
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                <span>Opzione 3 · Invita qualcuno</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Coinvolgi un vicino o nipote
              </h2>
              <form
                id="green-invite-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const name = inviteName.trim() || 'Amico di quartiere';
                  const token = quickAddCircleInvite(activeCitizen.id, name, inviteRelation);
                  setInviteName('');
                  setFeedback(`Invito pronto per ${name}! Codice: ${token.code}`);
                }}
                className="space-y-2 pt-1"
              >
                <input
                  type="text"
                  aria-label="Nome persona da invitare"
                  placeholder="Nome amico o vicino"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="min-h-[42px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-[#F8FAFC] px-3 text-sm font-semibold"
                />
                <select
                  aria-label="Ruolo"
                  value={inviteRelation}
                  onChange={(e) => setInviteRelation(e.target.value as CircleMember['roleLabel'])}
                  className="min-h-[40px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-[#F8FAFC] px-3 text-xs font-bold"
                >
                  <option value="Vicino">Vicino di casa</option>
                  <option value="Familiare">Familiare</option>
                  <option value="Giovane">Giovane / Nipote</option>
                </select>
              </form>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="submit"
                form="green-invite-form"
                className="min-h-[48px] w-full rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#1E40AF]"
              >
                Crea invito in 10 secondi
              </button>
              <button
                type="button"
                onClick={() => setSection('link')}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#1D4ED8] hover:underline"
              >
                <span>Vai al Cerchio & Banca del Tempo →</span>
              </button>
            </div>
          </article>
        </section>
      )}

      {mode === 'yellow' && (
        <section aria-label="Azioni Stato Giallo" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1 (Massima evidenza): KEEP IN TOUCH IMMEDIATO con Mario! */}
          <article className="flex flex-col justify-between rounded-3xl border-4 border-[#1D4ED8] bg-white p-6 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#DBEAFE] px-3 py-1 text-xs font-extrabold text-[#1D4ED8]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Keep in touch · Match oggi!</span>
                </span>
                <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400E]">
                  Stessa esigenza
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Anche Mario (76 anni) oggi vuole compagnia!
              </h2>

              <div className="rounded-2xl border-2 border-[#FBBF24] bg-[#FEFCE8] p-3.5 text-xs text-[#0F172A]">
                <p className="font-extrabold">
                  Mario R. · {activeCitizen.zone} (a 5 min da te)
                </p>
                <p className="mt-1 font-medium text-[#334155]">
                  Ha appena scelto anche lui il Giallo: <em>«Mi farebbe piacere fare due chiacchiere o un caffè in piazza».</em>
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setKeepInTouchSent(true);
                  rescheduleMeeting(
                    activeCitizen.id,
                    'Oggi · Keep in touch',
                    'Chiamata o caffè «Keep in touch» con Mario R. (76 anni)'
                  );
                  const msg = `Keep in touch avviato! Mario ha ricevuto il tuo invito per sentirvi o vedervi oggi.`;
                  setFeedback(msg);
                  speakText(msg);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#1E40AF]"
              >
                <Coffee className="h-4 w-4" aria-hidden="true" />
                <span>
                  {keepInTouchSent
                    ? 'Keep in touch attivo con Mario!'
                    : 'Avvia «Keep in touch» con Mario ora'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSection('link')}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#1D4ED8] hover:underline"
              >
                <span>Vedi altre persone vicine in LINK →</span>
              </button>
            </div>
          </article>

          {/* Card 2: Senti subito chi già conosci */}
          <article className="flex flex-col justify-between rounded-3xl border-2 border-[#047857] bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#047857]">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Opzione 2 · Una voce amica</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Chiedi una visita o chiamata a {myLovedOne}
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Se non sai cosa fare oggi, basta un saluto di 15 minuti con chi già ti conosce per
                cambiare giornata.
              </p>
              <div className="rounded-xl bg-[#ECFDF5] p-3 text-xs font-bold text-[#047857]">
                Contatto rapido autorizzato: {myLovedOne}
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  rescheduleMeeting(
                    activeCitizen.id,
                    'Oggi · Pomeriggio',
                    `Tè e due chiacchiere con ${myLovedOne}`
                  );
                  setFeedback(
                    `Messaggio inviato a ${myLovedOne}: ha ricevuto la tua richiesta di compagnia per oggi!`
                  );
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#065F46]"
              >
                Avvisa {myLovedOne} per oggi
              </button>
              <button
                type="button"
                onClick={() => setSection('care')}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#047857] hover:underline"
              >
                <span>Apri scheda ASCOLTAMI →</span>
              </button>
            </div>
          </article>

          {/* Card 3: Gruppo accogliente o attività senza fatica */}
          <article className="flex flex-col justify-between rounded-3xl border-2 border-[#9D174D] bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#9D174D]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Opzione 3 · Zero fatica</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Circolo vicino o merenda insieme
              </h2>
              {territorialOrgs[1] && (
                <div className="rounded-xl bg-[#FDF2F8] p-3 text-xs">
                  <p className="font-extrabold text-[#9D174D]">{territorialOrgs[1].name}</p>
                  <p className="mt-0.5 font-medium text-[#334155]">
                    {territorialOrgs[1].activityTitle} · {territorialOrgs[1].schedule}
                  </p>
                </div>
              )}
              <p className="text-xs font-medium text-[#334155]">
                Oppure prova il gioco tranquillo da seduti con una merenda di frutta fresca.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  if (territorialOrgs[1]) {
                    joinTerritorialOrg(territorialOrgs[1].id, activeCitizen.id);
                  }
                  confirmSocialiadiMeeting(
                    activeCitizen.id,
                    'Incontro dolce al gruppo di quartiere',
                    15,
                    ['partecipazione', 'reciprocita']
                  );
                  setFeedback(
                    `Perfetto! Ti abbiamo iscritta al gruppo "${territorialOrgs[1]?.name || 'di quartiere'}": ti aspettano volentieri!`
                  );
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#9D174D] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#831843]"
              >
                Partecipo senza impegno oggi!
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('life');
                  setLifeTab('a_tavola');
                }}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#9D174D] hover:underline"
              >
                <span>Altre idee dolci in LIFE →</span>
              </button>
            </div>
          </article>
        </section>
      )}

      {mode === 'red' && (
        <section aria-label="Azioni Stato Rosso" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: SENTI UN FAMILIARE O UNA PERSONA CARA */}
          <article className="flex flex-col justify-between rounded-3xl border-4 border-[#1D4ED8] bg-white p-6 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#1D4ED8]">
                <Heart className="h-5 w-5" aria-hidden="true" />
                <span>Opzione 1 · Familiare o Persona cara</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Chiama o avvisa subito {myLovedOne}
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Se oggi non ti senti al top o vuoi subito accanto una persona di casa, invia un
                avviso immediato a chi ti vuole bene.
              </p>

              <div>
                <label htmlFor="red-quick-note" className="block text-[11px] font-extrabold text-[#1D4ED8]">
                  Messaggio breve per {myLovedOne} (facoltativo):
                </label>
                <input
                  id="red-quick-note"
                  type="text"
                  value={redNote}
                  onChange={(e) => setRedNote(e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-xl border-2 border-[#1D4ED8]/25 bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A]"
                />
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  updateCitizenOrgState(
                    activeCitizen.id,
                    'red',
                    `Richiesta urgente verso persona cara (${myLovedOne}): ${redNote}`
                  );
                  const msg = `Avviso inviato subito a ${myLovedOne}! Ti chiamerà o passerà al più presto.`;
                  setFeedback(msg);
                  speakText(msg);
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#1E40AF]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Senti {myLovedOne} subito!</span>
              </button>
              <button
                type="button"
                onClick={() => setSection('link')}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#1D4ED8] hover:underline"
              >
                <span>Scegli un altro familiare in LINK →</span>
              </button>
            </div>
          </article>

          {/* Card 2: Aggancio al Medico / Casa della Comunità */}
          <article className="flex flex-col justify-between rounded-3xl border-4 border-[#C2310B] bg-white p-6 shadow-md">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#C2310B]">
                <Stethoscope className="h-5 w-5" aria-hidden="true" />
                <span>Opzione 2 · Medico / Casa della Comunità</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Collega subito al Dr. Marco Bellini
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Invia una segnalazione prioritaria alla <strong>Casa della Comunità</strong> per un
                ricontatto medico rapido o un orientamento sicuro.
              </p>
              <div className="rounded-xl bg-[#FFF1F2] p-3 text-xs font-bold text-[#C2310B]">
                Solo se hai autorizzato il medico nel Trust Center
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  createReferral({
                    citizenId: activeCitizen.id,
                    citizenName: `${activeCitizen.firstName} ${activeCitizen.lastNameInitial}`,
                    fromRole: 'ASCOLTAMI Stato Rosso (Cittadino)',
                    toRole: 'Dr. Marco Bellini — Casa della Comunità',
                    pathwayType: 'Percorso motorio supervisionato',
                    summaryNote: redNote,
                    requiresAuthorization: true,
                    authorizedByCitizen: true,
                    state: 'Inoltro',
                    assignedReferent: 'Dr. Marco Bellini',
                  });
                  setFeedback(
                    `Richiesta prioritaria inviata al Dr. Marco Bellini (Casa della Comunità) per ${activeCitizen.firstName}!`
                  );
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#C2310B] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#9E2607]"
              >
                Collega al Medico ora
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('health_hub');
                  setHealthTab('raccordo');
                }}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#C2310B] hover:underline"
              >
                <span>Apri stato raccordo in Health Hub</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 3: Supporto pratico in breve (Coach & Servizi Sociali) */}
          <article className="flex flex-col justify-between rounded-3xl border-2 border-[#047857] bg-white p-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#047857]">
                <Users className="h-5 w-5" aria-hidden="true" />
                <span>Opzione 3 · Aiuto pratico in giornata</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Referente & Servizi Sociali
              </h2>
              <p className="text-sm font-medium text-[#334155]">
                Attiva <strong>Elena Marchetti</strong> (Coach) e <strong>Francesca Neri</strong>{' '}
                (Servizi Sociali) per risolvere un’esigenza pratica, spesa o accompagnamento in breve.
              </p>
              <div className="rounded-xl bg-[#ECFDF5] p-3 text-xs font-bold text-[#047857]">
                Risposta territoriale in giornata
              </div>
            </div>

            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  updateCitizenOrgState(activeCitizen.id, 'red', redNote);
                  createReferral({
                    citizenId: activeCitizen.id,
                    citizenName: `${activeCitizen.firstName} ${activeCitizen.lastNameInitial}`,
                    fromRole: 'ASCOLTAMI Stato Rosso',
                    toRole: 'Servizi Sociali (Francesca Neri)',
                    pathwayType: 'Attività intergenerazionale',
                    summaryNote: redNote,
                    requiresAuthorization: true,
                    authorizedByCitizen: true,
                    state: 'Contatto',
                    assignedReferent: 'Francesca Neri & Elena Marchetti',
                  });
                  setFeedback(
                    `Richiesta pratica presa in carico da Francesca Neri & Elena Marchetti per ${activeCitizen.firstName}!`
                  );
                }}
                className="min-h-[48px] w-full rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#065F46]"
              >
                Richiedi aiuto pratico oggi
              </button>
              <button
                type="button"
                onClick={() => {
                  setSection('community_hub');
                  setCommunityTab('servizi_sociali');
                }}
                className="inline-flex w-full items-center justify-center gap-1 text-xs font-extrabold text-[#047857] hover:underline"
              >
                <span>Apri Servizi Sociali</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>
        </section>
      )}
    </main>
  );
};
