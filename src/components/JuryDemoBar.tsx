import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Play, X } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

interface DemoStepSpec {
  step: number;
  title: string;
  description: string;
  actorHint: string;
  actionLabel: string;
  run: () => void;
}

export const JuryDemoBar: React.FC = () => {
  const {
    demoStep,
    setDemoStep,
    switchRole,
    setActiveCitizenId,
    setSection,
    setLifeTab,
    setCommunityTab,
    setHealthTab,
    triggerNodoSignal,
    confirmSocialiadiMeeting,
    createReferral,
    addAuthorization,
    toggleAuthorization,
    authorizations,
  } = useAppState();

  if (demoStep === null) return null;

  const mariaCoachAuth = authorizations.find(
    (a) => a.citizenId === 'cit-maria' && a.recipientRole === 'coach'
  );

  const steps: DemoStepSpec[] = [
    {
      step: 1,
      title: '1. Maria (78 anni) preme ASCOLTAMI per chiedere compagnia',
      description:
        'Maria tocca "Vorrei compagnia" su ASCOLTAMI. Lo stato diventa Giallo e il diario CARE si aggiorna subito.',
      actorHint: 'Cittadino: Maria (78 anni)',
      actionLabel: 'Simula tocco ASCOLTAMI',
      run: () => {
        switchRole('citizen');
        setActiveCitizenId('cit-maria');
        setSection('care');
        triggerNodoSignal('cit-maria', 'compagnia');
      },
    },
    {
      step: 2,
      title: '2. Elena (Community Coach) riceve il segnale',
      description:
        'Elena vede solo i cittadini che l’hanno autorizzata, senza dati sanitari, e organizza il ricontatto.',
      actorHint: 'Community Coach: Elena Marchetti',
      actionLabel: 'Apri dashboard Coach',
      run: () => {
        switchRole('coach');
        setSection('link');
      },
    },
    {
      step: 3,
      title: '3. Luca (22 anni) sceglie un gioco cooperativo',
      description:
        'Luca apre LIFE → SOCIALIADI per organizzare un’attività reale con Maria e Sofia (12 anni).',
      actorHint: 'Familiare: Luca Conti',
      actionLabel: 'Vai a SOCIALIADI',
      run: () => {
        switchRole('family');
        setActiveCitizenId('cit-maria');
        setSection('life');
        setLifeTab('socialiadi');
      },
    },
    {
      step: 4,
      title: '4. LIFE propone movimento sicuro OMS 2020',
      description:
        'Il compositore "Muoviamoci insieme" crea una sessione adattabile dalle 34 schede verificate.',
      actorHint: 'LIFE → Movimento per la vita',
      actionLabel: 'Apri Movimento',
      run: () => {
        setSection('life');
        setLifeTab('movimento');
      },
    },
    {
      step: 5,
      title: '5. Scheda cartacea A4 pronta senza smartphone',
      description:
        'Ogni cittadino può stampare la scheda ASCOLTAMI, Socialiadi o Casa Attiva su foglio A4.',
      actorHint: 'CARE / ASCOLTAMI stampabile',
      actionLabel: 'Mostra scheda A4',
      run: () => {
        switchRole('citizen');
        setActiveCitizenId('cit-maria');
        setSection('care');
      },
    },
    {
      step: 6,
      title: '6. Incontro confermato: CARE torna Verde',
      description:
        'La conferma assegna medaglie cooperative (non individuali) e aggiorna lo stato di Maria su Verde.',
      actorHint: 'LIFE → CARE',
      actionLabel: 'Conferma incontro',
      run: () => {
        confirmSocialiadiMeeting(
          'cit-maria',
          'Staffetta delle Palline di Stoffa',
          25,
          ['partecipazione', 'collaborazione', 'movimento']
        );
        setSection('care');
      },
    },
    {
      step: 7,
      title: '7. Giovanni (83 anni, solo) chiede aiuto ai Servizi Sociali',
      description:
        'Senza rete familiare, Giovanni attiva un contatto territoriale visibile nei bisogni da approfondire.',
      actorHint: 'Servizi Sociali: Francesca Neri',
      actionLabel: 'Apri Servizi Sociali',
      run: () => {
        switchRole('social_worker');
        setActiveCitizenId('cit-giovanni');
        setSection('community_hub');
        setCommunityTab('servizi_sociali');
      },
    },
    {
      step: 8,
      title: '8. Raccordo territoriale verso Health Hub',
      description:
        'L’operatrice inoltra le sole informazioni necessarie per un percorso motorio supervisionato.',
      actorHint: 'Health Hub → Raccordo',
      actionLabel: 'Inoltra raccordo',
      run: () => {
        createReferral({
          citizenId: 'cit-giovanni',
          citizenName: 'Giovanni B. (83 anni)',
          fromRole: 'Servizi Sociali (Francesca Neri)',
          toRole: 'Casa della Comunità / Chinesiologa AMPA',
          pathwayType: 'Gruppo di cammino',
          summaryNote: 'Richiesta gruppo di cammino accompagnato in Quartiere Giardino.',
          requiresAuthorization: true,
          authorizedByCitizen: true,
          state: 'Inoltro',
          assignedReferent: 'Dott.ssa Chiara Serra (Chinesiologa AMPA)',
        });
        setSection('health_hub');
        setHealthTab('raccordo');
      },
    },
    {
      step: 9,
      title: '9. La Chinesiologa orienta Giovanni al gruppo di cammino',
      description:
        'Accesso limitato ai soli cittadini associati al percorso, senza diagnosi o prescrizioni.',
      actorHint: 'Chinesiologo AMPA: Dott.ssa Serra',
      actionLabel: 'Apri Area Professionista',
      run: () => {
        switchRole('kinesiologist');
        setSection('health_hub');
        setHealthTab('professionista');
      },
    },
    {
      step: 10,
      title: '10. Condivisione selettiva nel Trust Center',
      description:
        'Maria controlla ogni consenso separato, l’anteprima di condivisione e il registro accessi.',
      actorHint: 'Trust Center',
      actionLabel: 'Apri Trust Center',
      run: () => {
        switchRole('citizen');
        setActiveCitizenId('cit-maria');
        setSection('trust_center');
      },
    },
    {
      step: 11,
      title: '11. Revoca immediata e blocco degli accessi',
      description:
        'Revochiamo il permesso del Community Coach: la scheda di Maria risulta subito bloccata.',
      actorHint: 'Verifica blocco GDPR',
      actionLabel: 'Revoca e verifica blocco',
      run: () => {
        if (mariaCoachAuth && mariaCoachAuth.active) {
          toggleAuthorization(mariaCoachAuth.id, false);
        } else if (!mariaCoachAuth) {
          addAuthorization({
            citizenId: 'cit-maria',
            recipientRole: 'coach',
            recipientName: 'Elena Marchetti',
            organization: 'Rete Prossimità SOCIALIADI',
            purpose: 'Demo revoca',
            categories: ['contatto_organizzativo'],
            expiresAt: '31/05/2027',
          });
        }
        switchRole('coach');
        setSection('link');
      },
    },
    {
      step: 12,
      title: '12. Dashboard aggregate Comune, ASL e Finanziatori',
      description:
        'Enti finanziatori e programmatori vedono solo risultati aggregati esportabili in CSV o PDF.',
      actorHint: 'Ente Finanziatore (solo aggregati)',
      actionLabel: 'Mostra viste aggregate',
      run: () => {
        switchRole('funder');
        setSection('community_hub');
        setCommunityTab('bandi');
      },
    },
  ];

  const current = steps.find((s) => s.step === demoStep) || steps[0];

  return (
    <aside
      aria-label="Percorso guidato demo Long Life Hack"
      className="no-print border-b-2 border-[#047857] bg-[#ECFDF5] px-4 py-3.5 sm:px-6"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#047857]">
            <span>Percorso giuria (3 min)</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              Passo {current.step}/{steps.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#334155]">{current.actorHint}</span>
          </div>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">{current.title}</h2>
          <p className="max-w-3xl text-sm font-medium text-[#0F172A]">{current.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={current.step === 1}
            onClick={() => setDemoStep(Math.max(1, current.step - 1))}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border-2 border-[#047857]/30 bg-white px-3 py-1.5 text-xs font-bold text-[#047857] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Indietro</span>
          </button>

          <button
            type="button"
            onClick={current.run}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C2310B] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#9E2607] sm:flex-initial"
          >
            <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{current.actionLabel}</span>
          </button>

          {current.step < steps.length ? (
            <button
              type="button"
              onClick={() => {
                const next = steps[current.step];
                setDemoStep(next.step);
                next.run();
              }}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#047857] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#065F46]"
            >
              <span>Avanti</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDemoStep(null)}
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-[#047857] px-3.5 py-1.5 text-xs font-bold text-white"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Fine demo</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setDemoStep(null)}
            aria-label="Chiudi percorso guidato"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border-2 border-[#0F172A]/20 bg-white text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
