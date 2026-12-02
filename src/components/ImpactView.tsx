import React from 'react';
import { BarChart3, FlaskConical, ShieldAlert } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

export const ImpactView: React.FC = () => {
  const {
    citizens,
    medals,
    timeBank,
    referrals,
    socialEvaluations,
    territorialOrgs,
    diary,
    activeProfile,
  } = useAppState();

  const totalAdhesions = citizens.length;
  const totalConfirmedMeetings = citizens.reduce((a, c) => a + c.participationCount, 0);
  const totalMovementMinutes = citizens.reduce((a, c) => a + c.declaredMinutesWeek, 0);
  const greenContinuity = Math.round(
    (citizens.filter((c) => c.orgState === 'green').length / Math.max(1, citizens.length)) * 100
  );
  const intergenExchanges =
    citizens.reduce((a, c) => a + c.intergenerationalCount, 0) +
    timeBank.filter((t) => t.status === 'Confermato').length;
  const handledRequests = socialEvaluations.length + diary.filter((d) => d.type === 'nodo').length;
  const activatedPathways = referrals.length;
  const orgParticipants = territorialOrgs.reduce((a, o) => a + o.joinedCitizenIds.length, 0);

  const indicators = [
    { label: 'Adesione totale', value: `${totalAdhesions} cittadini`, note: '4 zone cittadine' },
    { label: 'Incontri confermati', value: `${totalConfirmedMeetings}`, note: 'LIFE → CARE' },
    { label: 'Minuti di movimento (sett.)', value: `${totalMovementMinutes} min`, note: 'Riferimento OMS 2020' },
    { label: 'Continuità contatti', value: `${greenContinuity}%`, note: 'Stato Verde programmato' },
    { label: 'Scambi intergenerazionali', value: `${intergenExchanges}`, note: 'Socialiadi + Banca Tempo' },
    { label: 'Richieste gestite', value: `${handledRequests}`, note: 'Segnali ASCOLTAMI + valutazioni' },
    { label: 'Percorsi sociosanitari', value: `${activatedPathways}`, note: 'Raccordi attivi' },
    { label: 'Accessibilità e gruppi', value: `${orgParticipants} iscrizioni`, note: 'Centri, biblioteche, cammino' },
  ];

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-10 sm:px-6 sm:py-8">
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-8">
        <p className="text-xs font-bold text-[#C2310B]">Impatto e Validazione</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-[#047857] sm:text-4xl">
          Il valore della comunità e Research Observatory
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#334155] sm:text-base">
          Numeri calcolati in tempo reale sui dati sintetici della demo.{' '}
          <strong>Non rappresentano risultati scientifici né prove di efficacia clinica.</strong>
        </p>
      </div>

      {activeProfile.role === 'researcher' && (
        <div className="rounded-xl border border-[#047857]/25 bg-[#DBEAFE] px-5 py-4 text-sm text-[#0F172A]">
          <strong>Profilo Ricercatore ({activeProfile.actorName}):</strong> accesso bloccato alle
          schede individuali. Disponibili solo serie aggregate e il disegno pilota futuro.
        </div>
      )}

      {/* Calculated Indicators Grid */}
      <section aria-labelledby="valore-kpi-heading" className="space-y-4">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="h-5 w-5 text-[#FBBF24]" aria-hidden="true" />
          <h2 id="valore-kpi-heading" className="font-display text-xl font-bold text-white sm:text-2xl">
            Indicatori di comunità (live)
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {indicators.map((ind) => (
            <div key={ind.label} className="rounded-2xl border border-[#047857]/20 bg-white p-4 sm:p-5">
              <p className="text-xs font-bold text-[#334155]">{ind.label}</p>
              <p className="font-mono-tabular mt-1.5 text-xl font-bold text-[#047857] sm:text-2xl">
                {ind.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#334155] sm:text-xs">{ind.note}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#047857]/20 bg-white p-6">
          <h3 className="font-display text-lg font-bold text-[#047857]">
            Medagliere cooperativo (zero classifica individuale)
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {Object.entries(medals).map(([k, v]) => (
              <div key={k} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold capitalize text-[#0F172A]">
                  <span>{k}</span>
                  <span className="font-mono-tabular text-[#C2310B]">{v}</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
                  <div className="h-full bg-[#047857]" style={{ width: `${Math.min(100, v * 3)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Observatory */}
      <section
        aria-labelledby="observatory-heading"
        className="rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/15 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#C2310B]">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span>Sviluppo futuro per Università ed Enti di Ricerca</span>
            </div>
            <h2 id="observatory-heading" className="font-display text-2xl font-bold text-[#047857]">
              Research Observatory — Studio pilota (T0 · 3 mesi · 6 mesi)
            </h2>
          </div>
          <span className="rounded-lg border border-[#047857]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#047857]">
            Previa approvazione etica e licenze
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF] p-5">
            <p className="font-mono-tabular text-xs font-bold text-[#C2310B]">T0 · BASELINE</p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#047857]">
              Consenso dedicato e avvio
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#0F172A]">
              Rilevazione con strumenti validati su solitudine, supporto sociale, autoefficacia,
              attività fisica, benessere e autonomia funzionale.
            </p>
          </div>
          <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF] p-5">
            <p className="font-mono-tabular text-xs font-bold text-[#C2310B]">T3 · 3 MESI</p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#047857]">
              Verifica continuità
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#0F172A]">
              Monitoraggio di aderenza, ostacoli pratici e tenuta delle reti intergenerazionali sul
              territorio.
            </p>
          </div>
          <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF] p-5">
            <p className="font-mono-tabular text-xs font-bold text-[#C2310B]">T6 · 6 MESI</p>
            <h3 className="mt-1 font-display text-lg font-bold text-[#047857]">
              Analisi pseudonimizzata
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#0F172A]">
              Dataset separati dall’identità diretta ai sensi degli artt. 9 e 89 GDPR e delle tutele
              sui minori.
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#C2310B]/40 bg-[#FFEDD5]/60 p-4 text-xs text-[#0F172A]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C2310B]" aria-hidden="true" />
          <p>
            <strong>Nota etica e giuridica:</strong> in questa demo non si usano dati reali né test
            protetti da copyright senza licenza. L’accesso dei ricercatori in produzione richiederà
            Comitato Etico e DPIA.
          </p>
        </div>
      </section>
    </main>
  );
};
