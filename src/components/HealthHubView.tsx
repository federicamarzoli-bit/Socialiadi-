import React, { useState } from 'react';
import {
  Activity,
  ArrowRightLeft,
  Building,
  CheckCircle2,
  Hospital,
  Lock,
  Send,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { ReferralLifecycleState, SociosanitaryReferral } from '../types';

const PATHWAY_OPTIONS: SociosanitaryReferral['pathwayType'][] = [
  'Gruppo di cammino',
  'Attività intergenerazionale',
  'Volontariato',
  'Attività Fisica Adattata (AFA)',
  'Esercizio Fisico Strutturato (EFS)',
  'Palestra della Salute',
  'Percorso motorio supervisionato',
];

const LIFECYCLE_STATES: ReferralLifecycleState[] = [
  'Proposta',
  'Autorizzazione',
  'Inoltro',
  'Ricezione',
  'Contatto',
  'Avvio',
  'Conclusione',
  'Rifiuto',
  'Revoca',
];

export const HealthHubView: React.FC = () => {
  const {
    activeProfile,
    activeCitizen,
    healthTab,
    setHealthTab,
    citizens,
    referrals,
    createReferral,
    advanceReferralState,
    checkPermission,
    addAuthorization,
    logAccessAttempt,
    rescheduleMeeting,
    setSection,
  } = useAppState();

  const [shareRecipient, setShareRecipient] = useState<'health_pro' | 'kinesiologist'>('kinesiologist');
  const [sharePreviewOpen, setSharePreviewOpen] = useState(false);
  const [healthFeedback, setHealthFeedback] = useState<string | null>(null);

  // Professional orientation form
  const [orientCitizenId, setOrientCitizenId] = useState('cit-giovanni');
  const [orientPathway, setOrientPathway] =
    useState<SociosanitaryReferral['pathwayType']>('Gruppo di cammino');
  const [orientNote, setOrientNote] = useState(
    'Orientamento a gruppo di cammino supervisionato con appoggio e progressione graduale.'
  );

  // ASL/Hospital proposal form
  const [aslCitizenId, setAslCitizenId] = useState('cit-maria');
  const [aslPathway, setAslPathway] =
    useState<SociosanitaryReferral['pathwayType']>('Attività Fisica Adattata (AFA)');
  const [aslReferent, setAslReferent] = useState('Dott.ssa Chiara Serra (Chinesiologa AMPA)');

  const associatedProfessionals = [
    {
      id: 'health-bellini',
      name: 'Dr. Marco Bellini',
      role: 'Medico di Medicina Generale · Casa della Comunità Oltrarno',
      scope: 'Prevenzione territoriale e orientamento volontario (nessuna ricetta clinica in app)',
    },
    {
      id: 'kin-serra',
      name: 'Dott.ssa Chiara Serra',
      role: 'Chinesiologa AMPA · Palestra della Salute',
      scope: 'Attività Motorie Preventive e Adattate (AFA/EFS) e gruppi di cammino',
    },
    {
      id: 'ifec-1',
      name: 'Infermiera di Famiglia e Comunità (IFeC)',
      role: 'Casa della Comunità — DM 77/2022',
      scope: 'Raccordo territoriale di prossimità e prevenzione',
    },
  ];

  const isProRole =
    activeProfile.role === 'health_pro' || activeProfile.role === 'kinesiologist';
  const isAslRole = activeProfile.role === 'asl_hospital';

  const handleConfirmSelectiveShare = () => {
    const recName =
      shareRecipient === 'health_pro'
        ? 'Dr. Marco Bellini (MMG)'
        : 'Dott.ssa Chiara Serra (Chinesiologa AMPA)';
    const orgName =
      shareRecipient === 'health_pro'
        ? 'Casa della Comunità Oltrarno'
        : 'Palestra della Salute & AFA';

    addAuthorization({
      citizenId: activeCitizen.id,
      recipientRole: shareRecipient,
      recipientName: recName,
      organization: orgName,
      purpose: 'Consultazione riepilogo selettivo attività motorie e obiettivi di benessere',
      categories: ['movimento_benessere', 'raccordo_sociosanitario'],
      expiresAt: '31/05/2027',
    });
    logAccessAttempt(
      'citizen',
      activeCitizen.id,
      'movimento_benessere',
      `Condivisione selettiva confermata verso ${recName}`,
      'Consentito',
      'Autorizzazione esplicita registrata nel Trust Center.'
    );
    setSharePreviewOpen(false);
    setHealthFeedback(
      `Riepilogo selettivo condiviso con ${recName}. Autorizzazione visibile e revocabile nel Trust Center.`
    );
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
      {/* Header + Tabs */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#C2310B]">
            Health Hub · La salute incontra la comunità
          </p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            Continuità tra cittadini, Casa della Comunità, ASL e territorio
          </h1>
          <p className="text-sm text-[#334155] sm:text-base">
            Collega ASL, Dipartimenti di prevenzione, Case della Comunità, ospedali, MMG/pediatri,
            specialisti, IFeC, fisioterapisti, psicologi e chinesiologi AMPA senza creare un FSE parallelo.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Sezioni Health Hub"
          className="flex w-full gap-1.5 overflow-x-auto no-scrollbar rounded-xl bg-[#D1FAE5]/55 p-1.5 lg:w-auto"
        >
          {[
            { id: 'cittadino', label: 'Area Cittadino', icon: Activity },
            { id: 'professionista', label: 'Area Professionista', icon: Stethoscope },
            { id: 'asl_ospedale', label: 'ASL, Ospedale e Clinica', icon: Hospital },
            { id: 'raccordo', label: 'Raccordo sociosanitario', icon: ArrowRightLeft },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = healthTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHealthTab(tab.id as typeof healthTab)}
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

      {healthFeedback && (
        <div
          role="status"
          className="rounded-xl border border-[#047857]/25 bg-[#D1FAE5]/60 px-5 py-3.5 text-sm font-semibold text-[#047857]"
        >
          {healthFeedback}
        </div>
      )}

      {/* ================= 1. AREA CITTADINO: IL MIO PERCORSO DI BENESSERE ================= */}
      {healthTab === 'cittadino' && (
        <div className="space-y-8">
          {activeProfile.aggregatedOnly ? (
            <div className="rounded-2xl border border-[#C2310B]/40 bg-white p-8">
              <h2 className="font-display text-2xl font-bold text-[#047857]">
                Accesso individuale non consentito per {activeProfile.label}
              </h2>
              <p className="mt-2 text-sm text-[#0F172A]">
                I profili programmatori e finanziatori non accedono ai percorsi individuali dei cittadini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <section className="rounded-2xl border border-[#047857]/15 bg-white p-6">
                  <h2 className="font-display text-2xl font-bold text-[#047857]">
                    Il mio percorso di benessere — {activeCitizen.firstName} {activeCitizen.lastNameInitial}
                  </h2>
                  <p className="mt-1 text-xs text-[#334155]">
                    Riepilogo personale di attività motorie, appuntamenti e obiettivi concordati. I familiari non hanno accesso automatico ai dati sanitari.
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#047857]/12 bg-white p-4">
                      <p className="text-xs text-[#334155]">Movimento dichiarato</p>
                      <p className="font-mono-tabular mt-1 text-xl font-bold text-[#047857]">
                        {activeCitizen.declaredMinutesWeek} min/sett
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#047857]/12 bg-white p-4">
                      <p className="text-xs text-[#334155]">Prossimo incontro</p>
                      <p className="mt-1 text-sm font-bold text-[#047857]">
                        {activeCitizen.nextMeetingDate}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#047857]/12 bg-white p-4">
                      <p className="text-xs text-[#334155]">Percorsi attivi</p>
                      <p className="mt-1 text-sm font-bold text-[#C2310B]">
                        {activeCitizen.recommendedPathways.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#047857]/10 pt-4">
                    <h3 className="text-sm font-bold text-[#047857]">
                      Professionisti e servizi territoriali associati
                    </h3>
                    <ul className="space-y-2 text-sm">
                      {associatedProfessionals.map((pro) => (
                        <li
                          key={pro.id}
                          className="rounded-xl border border-[#047857]/12 bg-white p-3.5"
                        >
                          <p className="font-bold text-[#047857]">{pro.name}</p>
                          <p className="text-xs font-semibold text-[#C2310B]">{pro.role}</p>
                          <p className="mt-0.5 text-xs text-[#334155]">{pro.scope}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>

              {/* Selective Sharing Preview */}
              <div className="space-y-5 lg:col-span-5">
                <section className="rounded-2xl border border-[#047857]/18 bg-[#DBEAFE]/55 p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#047857]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Condivisione selettiva con professionista specifico</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#047857]">
                    Scegli cosa condividere prima di confermare
                  </h3>
                  <p className="mt-1 text-xs text-[#0F172A]">
                    Puoi condividere soltanto il riepilogo motorio e gli obiettivi concordati con un
                    professionista specifico, quando giuridicamente consentito.
                  </p>

                  <div className="mt-4 space-y-3">
                    <label htmlFor="share-pro-select" className="block text-xs font-bold text-[#047857]">
                      Destinatario autorizzato
                    </label>
                    <select
                      id="share-pro-select"
                      value={shareRecipient}
                      onChange={(e) =>
                        setShareRecipient(e.target.value as 'health_pro' | 'kinesiologist')
                      }
                      className="min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                    >
                      <option value="kinesiologist">
                        Dott.ssa Chiara Serra — Chinesiologa AMPA
                      </option>
                      <option value="health_pro">
                        Dr. Marco Bellini — Medico di Medicina Generale
                      </option>
                    </select>

                    <button
                      type="button"
                      onClick={() => setSharePreviewOpen(!sharePreviewOpen)}
                      className="min-h-[42px] w-full rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-[#EFF6FF]"
                    >
                      {sharePreviewOpen
                        ? 'Nascondi anteprima'
                        : 'Mostra anteprima prima della conferma'}
                    </button>

                    {sharePreviewOpen && (
                      <div className="space-y-3 rounded-xl border border-[#047857]/20 bg-white p-4 text-xs">
                        <p className="font-bold text-[#047857]">
                          Anteprima esatta dei dati condivisi:
                        </p>
                        <ul className="list-disc space-y-1 pl-4 text-[#0F172A]">
                          <li>Nome e fascia d’età: {activeCitizen.firstName} {activeCitizen.lastNameInitial} ({activeCitizen.age} anni)</li>
                          <li>Minuti di movimento settimanali dichiarati: {activeCitizen.declaredMinutesWeek} min</li>
                          <li>Percorsi attivi: {activeCitizen.recommendedPathways.join(', ')}</li>
                          <li>Esclusi: referti clinici, diagnosi, indirizzo esatto, terapie farmacologiche</li>
                        </ul>
                        <button
                          type="button"
                          onClick={handleConfirmSelectiveShare}
                          className="min-h-[38px] w-full rounded-lg bg-[#C2310B] px-3 py-1.5 font-semibold text-white"
                        >
                          Conferma autorizzazione selettiva
                        </button>
                      </div>
                    )}
                  </div>
                </section>

                <div className="rounded-xl border border-[#047857]/15 bg-white p-5 text-xs text-[#334155]">
                  <strong>Consenso informato alle prestazioni sanitarie:</strong> è sempre gestito
                  separatamente dai professionisti sanitari ai sensi degli artt. 6 e 9 GDPR.
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= 2. AREA PROFESSIONISTA & SOCIAL PRESCRIBING ================= */}
      {healthTab === 'professionista' && (
        <div className="space-y-8">
          {!isProRole ? (
            <div className="rounded-2xl border border-[#C2310B]/50 bg-white p-8">
              <div className="flex items-start gap-4">
                <Lock className="h-7 w-7 shrink-0 text-[#C2310B]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#047857]">
                    Area riservata a Professionisti Sanitari e Chinesiologi AMPA
                  </h2>
                  <p className="mt-2 text-sm text-[#0F172A]">
                    Per accedere alle schede dei soli cittadini associati al proprio percorso con
                    autorizzazione attiva nel Trust Center, seleziona{' '}
                    <strong>Professionista Sanitario (Dr. Bellini)</strong> o{' '}
                    <strong>Chinesiologo AMPA (Dott.ssa Serra)</strong> dal selettore in alto.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-[#047857]/18 bg-[#D1FAE5]/45 px-5 py-3.5 text-sm text-[#0F172A]">
                <strong>Perimetro di competenza ({activeProfile.actorName}):</strong> visualizzazione
                limitata ai soli cittadini associati al percorso e con autorizzazione attiva.{' '}
                <strong>Non si generano diagnosi, prescrizioni mediche o modifiche terapeutiche.</strong>{' '}
                La promozione generale del movimento è distinta dai percorsi riabilitativi individualizzati.
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Associated Citizens */}
                <section className="space-y-4 lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-[#047857]">
                    Cittadini associati ai tuoi percorsi
                  </h2>
                  <div className="space-y-3">
                    {citizens
                      .filter((c) =>
                        activeProfile.role === 'health_pro'
                          ? c.associatedHealthProIds.includes('health-bellini')
                          : c.associatedHealthProIds.includes('kin-serra')
                      )
                      .slice(0, 6)
                      .map((cit) => {
                        const perm = checkPermission(
                          activeProfile.role,
                          cit.id,
                          'movimento_benessere'
                        );
                        return (
                          <article
                            key={cit.id}
                            className={`rounded-xl border p-5 ${
                              perm.allowed
                                ? 'border-[#047857]/18 bg-white'
                                : 'border-[#C2310B]/40 bg-[#C2310B]/10'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <h3 className="font-display text-lg font-bold text-[#047857]">
                                  {cit.firstName} {cit.lastNameInitial} ({cit.age} anni · {cit.zone})
                                </h3>
                                <p className="text-xs text-[#334155]">
                                  Percorsi attivi: {cit.recommendedPathways.join(', ')}
                                </p>
                              </div>
                              <span className="text-xs font-semibold text-[#047857]">
                                {perm.allowed ? 'Condivisione autorizzata' : 'Accesso bloccato'}
                              </span>
                            </div>

                            {perm.allowed ? (
                              <div className="mt-3 space-y-2 text-sm">
                                <p>
                                  Riepilogo condiviso: <strong>{cit.declaredMinutesWeek} min/sett</strong>{' '}
                                  · Ultima attività: {cit.lastActivityTitle}
                                </p>
                                <div className="flex flex-wrap gap-2 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      rescheduleMeeting(
                                        cit.id,
                                        'Mercoledì, 10:00 (Follow-up)',
                                        'Sessione gruppo di cammino / AFA'
                                      );
                                      setHealthFeedback(
                                        `Appuntamento di follow-up fissato per ${cit.firstName}.`
                                      );
                                    }}
                                    className="min-h-[36px] rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-[#EFF6FF]"
                                  >
                                    Programma follow-up
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setOrientCitizenId(cit.id)}
                                    className="min-h-[36px] rounded-lg border border-[#047857]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#047857]"
                                  >
                                    Orienta a Social Prescribing / AFA
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <p className="mt-2 text-xs text-[#9E2607]">
                                {perm.reason}
                              </p>
                            )}
                          </article>
                        );
                      })}
                  </div>
                </section>

                {/* Social Prescribing & AFA/EFS Orientation */}
                <section className="space-y-5 lg:col-span-5">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const target = citizens.find((c) => c.id === orientCitizenId);
                      createReferral({
                        citizenId: orientCitizenId,
                        citizenName: target
                          ? `${target.firstName} ${target.lastNameInitial}`
                          : orientCitizenId,
                        fromRole: activeProfile.actorName,
                        toRole: 'Rete Territoriale / Palestra della Salute',
                        pathwayType: orientPathway,
                        summaryNote: orientNote,
                        requiresAuthorization: true,
                        authorizedByCitizen: true,
                        state: 'Avvio',
                        assignedReferent: 'Dott.ssa Chiara Serra',
                      });
                      setHealthFeedback(
                        `Orientamento verso "${orientPathway}" registrato per ${target?.firstName}.`
                      );
                    }}
                    className="space-y-4 rounded-2xl border border-[#047857]/18 bg-white p-6"
                  >
                    <h2 className="font-display text-xl font-bold text-[#047857]">
                      Social Prescribing & Attività Fisica Adattata
                    </h2>
                    <p className="text-xs text-[#334155]">
                      Orienta verso gruppi di cammino, attività intergenerazionali, volontariato,
                      AFA, EFS, Palestre della Salute o percorsi supervisionati.
                    </p>

                    <div>
                      <label htmlFor="orient-cit" className="block text-xs font-bold text-[#047857]">
                        Cittadino associato
                      </label>
                      <select
                        id="orient-cit"
                        value={orientCitizenId}
                        onChange={(e) => setOrientCitizenId(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      >
                        <option value="cit-giovanni">Giovanni B. (83 anni)</option>
                        <option value="cit-maria">Maria R. (78 anni)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="orient-path" className="block text-xs font-bold text-[#047857]">
                        Percorso territoriale consigliato
                      </label>
                      <select
                        id="orient-path"
                        value={orientPathway}
                        onChange={(e) =>
                          setOrientPathway(
                            e.target.value as SociosanitaryReferral['pathwayType']
                          )
                        }
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      >
                        {PATHWAY_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="orient-note" className="block text-xs font-bold text-[#047857]">
                        Nota organizzativa (non clinica)
                      </label>
                      <textarea
                        id="orient-note"
                        rows={2}
                        value={orientNote}
                        onChange={(e) => setOrientNote(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#047857]/25 bg-white p-2.5 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="min-h-[42px] w-full rounded-xl bg-[#047857] px-4 py-2 text-xs font-semibold text-[#EFF6FF]"
                    >
                      Invia orientamento e aggiorna percorso
                    </button>
                  </form>
                </section>
              </div>
            </>
          )}
        </div>
      )}

      {/* ================= 3. AREA ASL, OSPEDALE E CLINICA ================= */}
      {healthTab === 'asl_ospedale' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-[#047857]/18 bg-[#DBEAFE]/55 px-5 py-4 text-sm text-[#0F172A]">
            <strong>Modello di continuità Ospedale–Territorio (DM 77/2022):</strong> ASL, Case della
            Comunità, ospedali e cliniche possono proporre volontariamente al cittadino, dopo
            valutazione professionale, un percorso di socializzazione, movimento o prevenzione.
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Propose Pathway (if ASL or Health Pro) */}
            <div className="rounded-2xl border border-[#047857]/20 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#047857]">
                Proposta di continuità territoriale
              </h2>
              <p className="mt-1 text-xs font-medium text-[#334155]">
                {isAslRole || isProRole
                  ? 'Inoltra richiesta di raccordo con referente assegnato e conferma.'
                  : 'Seleziona il profilo Referente ASL / Ospedale (Dr.ssa Rinaldi) per inviare proposte.'}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const target = citizens.find((c) => c.id === aslCitizenId);
                  createReferral({
                    citizenId: aslCitizenId,
                    citizenName: target
                      ? `${target.firstName} ${target.lastNameInitial}`
                      : aslCitizenId,
                    fromRole: 'ASL / Ospedale San Lorenzo (Dr.ssa Rinaldi)',
                    toRole: 'Territorio & Palestra della Salute',
                    pathwayType: aslPathway,
                    summaryNote:
                      'Proposta volontaria post-valutazione di percorso preventivo e socializzazione.',
                    requiresAuthorization: true,
                    authorizedByCitizen: false,
                    state: 'Proposta',
                    assignedReferent: aslReferent,
                  });
                  setHealthFeedback(
                    `Proposta ASL inviata per ${target?.firstName}: in attesa di autorizzazione del cittadino.`
                  );
                }}
                className="mt-4 space-y-3"
              >
                <select
                  aria-label="Cittadino"
                  value={aslCitizenId}
                  onChange={(e) => setAslCitizenId(e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                >
                  <option value="cit-maria">Maria R. (78 anni · Oltrarno)</option>
                  <option value="cit-giovanni">Giovanni B. (83 anni · Quartiere Giardino)</option>
                </select>
                <select
                  aria-label="Percorso proposto"
                  value={aslPathway}
                  onChange={(e) =>
                    setAslPathway(e.target.value as SociosanitaryReferral['pathwayType'])
                  }
                  className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                >
                  {PATHWAY_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  aria-label="Referente assegnato"
                  value={aslReferent}
                  onChange={(e) => setAslReferent(e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                />
                <button
                  type="submit"
                  disabled={!isAslRole && !isProRole}
                  className="min-h-[42px] w-full rounded-xl bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46] disabled:opacity-45"
                >
                  Proponi percorso territoriale
                </button>
              </form>
            </div>

            {/* Aggregated Indicators for Territorial Health Planning */}
            <div className="space-y-5 rounded-2xl border border-[#047857]/20 bg-white p-6 lg:col-span-7">
              <h2 className="font-display text-xl font-bold text-[#047857]">
                Indicatori aggregati ASL
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#047857]/18 bg-[#EFF6FF]/55 p-4">
                  <p className="text-xs font-semibold text-[#334155]">Percorsi attivi</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#047857]">
                    {referrals.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#047857]/18 bg-[#EFF6FF]/55 p-4">
                  <p className="text-xs font-semibold text-[#334155]">Over 65 in prevenzione</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#047857]">
                    {citizens.filter((c) => c.whoGroup === '65+').length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#047857]/18 bg-[#EFF6FF]/55 p-4">
                  <p className="text-xs font-semibold text-[#334155]">Case della Comunità</p>
                  <p className="font-mono-tabular mt-1 text-2xl font-bold text-[#C2310B]">2</p>
                </div>
              </div>

              <div className="rounded-xl border border-[#047857]/18 bg-[#DBEAFE]/45 p-4 text-xs text-[#0F172A]">
                <strong>Interoperabilità futura:</strong> SOCIALIADI 2056 non è un Fascicolo Sanitario
                Elettronico parallelo. L’eventuale colloquio con FSE 2.0 e standard{' '}
                <strong>HL7 FHIR</strong> è previsto solo come sviluppo futuro previo accordo
                istituzionale e DPIA.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 4. RACCORDO SOCIOSANITARIO ================= */}
      {healthTab === 'raccordo' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#047857]/20 bg-white p-5 text-sm text-[#0F172A]">
            <strong>Raccordo bidirezionale (Sociale ↔ Sanitario):</strong> condivisione minimizzata
            delle sole informazioni organizzative necessarie e autorizzate.
          </div>

          <div className="space-y-4">
            {referrals.map((ref) => (
              <article
                key={ref.id}
                className="rounded-2xl border border-[#047857]/20 bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#C2310B]">
                      {ref.pathwayType} · Aggiornato: {ref.updatedAt}
                    </p>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-[#047857]">
                      {ref.citizenName}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#334155]">
                      Da: <strong>{ref.fromRole}</strong> → A: <strong>{ref.toRole}</strong> ·
                      Referente: <strong>{ref.assignedReferent}</strong>
                    </p>
                  </div>

                  <span className="rounded-lg border border-[#047857]/30 bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#047857]">
                    Stato: {ref.state}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#0F172A]">{ref.summaryNote}</p>

                <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#047857]/12 pt-3">
                  <span className="mr-2 text-xs font-bold text-[#334155]">
                    Aggiorna stato:
                  </span>
                  {LIFECYCLE_STATES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => advanceReferralState(ref.id, st)}
                      className={`min-h-[32px] rounded-md px-2.5 text-xs font-bold transition-colors ${
                        ref.state === st
                          ? 'bg-[#047857] text-white'
                          : 'border border-[#047857]/25 bg-white text-[#047857] hover:bg-[#D1FAE5]/60'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </main>
  );
};
