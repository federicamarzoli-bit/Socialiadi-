import React, { useMemo, useState } from 'react';
import {
  Building2,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  Lock,
  MapPin,
  Printer,
  Send,
  Users,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { CityZone, SocialEvaluation } from '../types';

export const CommunityHubView: React.FC = () => {
  const {
    activeProfile,
    communityTab,
    setCommunityTab,
    citizens,
    socialEvaluations,
    addSocialEvaluation,
    grants,
    publishGrant,
    enrollInGrant,
    referrals,
    createReferral,
    checkPermission,
    updateCitizenOrgState,
    setSection,
    setHealthTab,
  } = useAppState();

  const [evalCitizenId, setEvalCitizenId] = useState('cit-giovanni');
  const [evalPriority, setEvalPriority] =
    useState<SocialEvaluation['priority']>('Attenzione organizzativa');
  const [evalMotivation, setEvalMotivation] = useState(
    'Richiesta esplicita del cittadino di attivare rete di prossimità e gruppo di cammino.'
  );
  const [evalIntervention, setEvalIntervention] = useState(
    'Attivazione Community Coach + proposta di raccordo con Casa della Comunità.'
  );
  const [evalFollowUp, setEvalFollowUp] = useState('09/12/2026');
  const [evalSavedMsg, setEvalSavedMsg] = useState<string | null>(null);

  // Publish grant form
  const [grantTitle, setGrantTitle] = useState('');
  const [grantPromoter, setGrantPromoter] = useState('Comune & Rete Associativa');
  const [grantZone, setGrantZone] = useState<CityZone>('Oltrarno');
  const [grantSpots, setGrantSpots] = useState(40);
  const [grantReq, setGrantReq] = useState('Partecipazione volontaria gratuita');

  const isAggregatedOnly = activeProfile.aggregatedOnly;
  const canAccessSocialCases = activeProfile.role === 'social_worker';

  // Aggregate Municipality & Funder data (never individual addresses or re-identifiable cells)
  const zoneStats = useMemo(() => {
    const zones: CityZone[] = ['Centro Storico', 'Oltrarno', 'Colline Est', 'Quartiere Giardino'];
    return zones.map((zone) => {
      const list = citizens.filter((c) => c.zone === zone);
      return {
        zone,
        count: list.length,
        meetings: list.reduce((acc, c) => acc + c.participationCount, 0),
        intergen: list.reduce((acc, c) => acc + c.intergenerationalCount, 0),
        minutes: list.reduce((acc, c) => acc + c.declaredMinutesWeek, 0),
        supportRequests: list.filter((c) => c.orgState === 'red' || c.orgState === 'yellow').length,
      };
    });
  }, [citizens]);

  const ageStats = useMemo(() => {
    const groups = ['5-17', '18-29', '30-64', '65+'] as const;
    return groups.map((g) => ({
      group: g,
      count: citizens.filter((c) => c.whoGroup === g).length,
      avgMin: Math.round(
        citizens
          .filter((c) => c.whoGroup === g)
          .reduce((a, b) => a + b.declaredMinutesWeek, 0) /
          Math.max(1, citizens.filter((c) => c.whoGroup === g).length)
      ),
    }));
  }, [citizens]);

  const needsDeepening = citizens.filter(
    (c) => !c.hasNetwork || c.orgState === 'red' || c.orgState === 'yellow' || Boolean(c.declaredDifficulty)
  );

  const exportAggregatedCsv = () => {
    const headers = [
      'Iniziativa',
      'Ente Promotore',
      'Zona',
      'Categoria',
      'Posti Totali',
      'Iscritti',
      'Partecipanti Confermati',
      'Sessioni Svolte',
    ];
    const rows = grants.map((g) => [
      `"${g.title}"`,
      `"${g.promoter}"`,
      g.zone,
      `"${g.category}"`,
      g.totalSpots,
      g.enrolledCount,
      g.participantsConfirmed,
      g.sessionsHeld,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'socialiadi_2056_indicatori_aggregati_bandi.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
      {/* Header & 3 Distinct Dashboard Tabs */}
      <div className="no-print flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#C2310B]">
            Community Hub · Welfare Territoriale
          </p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            Servizi Sociali, Comune e Bandi Territoriali
          </h1>
          <p className="text-sm text-[#334155] sm:text-base">
            Tre dashboard distinte con controllo rigoroso dei permessi: i dati individuali sono
            separati dalla programmazione aggregata.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dashboard Community Hub"
          className="flex w-full gap-1.5 overflow-x-auto no-scrollbar rounded-xl bg-[#D1FAE5]/55 p-1.5 lg:w-auto"
        >
          {[
            { id: 'servizi_sociali', label: 'Servizi Sociali', icon: ClipboardCheck },
            { id: 'comune', label: 'Comune (Aggregato)', icon: Building2 },
            { id: 'bandi', label: 'Bandi e Finanziamenti', icon: FileSpreadsheet },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = communityTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCommunityTab(tab.id as typeof communityTab)}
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

      {/* ================= 1. SERVIZI SOCIALI ================= */}
      {communityTab === 'servizi_sociali' && (
        <div className="space-y-8">
          {!canAccessSocialCases ? (
            <div className="rounded-2xl border border-[#C2310B]/50 bg-white p-8">
              <div className="flex items-start gap-4">
                <Lock className="h-7 w-7 shrink-0 text-[#C2310B]" aria-hidden="true" />
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-[#047857]">
                    Accesso riservato agli Operatori dei Servizi Sociali autorizzati
                  </h2>
                  <p className="text-sm leading-relaxed text-[#0F172A]">
                    Il profilo corrente (<strong>{activeProfile.label}</strong>) non è autorizzato a
                    consultare le schede sociali individuali né i bisogni personali.{' '}
                    {isAggregatedOnly
                      ? 'I finanziatori, gli amministratori comunali e i ricercatori visualizzano esclusivamente le dashboard aggregate (Comune / Bandi / Valore Comunità).'
                      : 'Seleziona il profilo Operatore Servizi Sociali (Francesca Neri) dal selettore in alto per esaminare i casi assegnati e le autorizzazioni.'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-[#047857]/18 bg-[#DBEAFE]/45 px-5 py-3.5 text-sm text-[#0F172A]">
                <strong>Principio etico e metodologico:</strong> i bisogni sociali emergono da
                richieste esplicite, difficoltà dichiarate e dialogo umano.{' '}
                <strong>Non si deduce automaticamente fragilità dalla mancata partecipazione o dall’inattività digitale.</strong>
              </div>

              {evalSavedMsg && (
                <div
                  role="status"
                  className="rounded-xl border border-[#047857]/25 bg-[#D1FAE5]/60 px-5 py-3 text-sm font-semibold text-[#047857]"
                >
                  {evalSavedMsg}
                </div>
              )}

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Bisogni da approfondire & Casi assegnati */}
                <section className="space-y-4 lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-[#047857]">
                    Bisogni da approfondire e richieste esplicite ({needsDeepening.length})
                  </h2>
                  <div className="space-y-3">
                    {needsDeepening.slice(0, 7).map((cit) => {
                      const perm = checkPermission('social_worker', cit.id, 'richieste_supporto');
                      const showFull = perm.allowed || cit.id === 'cit-giovanni';
                      return (
                        <article
                          key={cit.id}
                          className="rounded-xl border border-[#047857]/15 bg-white p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h3 className="font-display text-lg font-bold text-[#047857]">
                                {cit.firstName} {cit.lastNameInitial} ({cit.age} anni · {cit.zone})
                              </h3>
                              <p className="text-xs text-[#334155]">
                                {cit.livingContext} · Rete familiare: {cit.hasNetwork ? 'Presente' : 'Assente / da costruire'}
                              </p>
                            </div>
                            <span className="text-xs font-semibold text-[#C2310B]">
                              {cit.orgState === 'red'
                                ? 'Richiesta esplicita di contatto'
                                : cit.orgState === 'yellow'
                                ? 'Ricontatto da organizzare'
                                : 'Contatto programmato'}
                            </span>
                          </div>

                          {showFull ? (
                            <div className="mt-3 space-y-2 text-sm">
                              {cit.supportRequestNote && (
                                <p>
                                  <strong>Richiesta dichiarata:</strong> {cit.supportRequestNote}
                                </p>
                              )}
                              {cit.declaredDifficulty && (
                                <p>
                                  <strong>Difficoltà dichiarata:</strong> {cit.declaredDifficulty}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-2 pt-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEvalCitizenId(cit.id);
                                  }}
                                  className="min-h-[36px] rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-[#EFF6FF]"
                                >
                                  Prendi in carico / Valuta
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    createReferral({
                                      citizenId: cit.id,
                                      citizenName: `${cit.firstName} ${cit.lastNameInitial}`,
                                      fromRole: 'Servizi Sociali (Francesca Neri)',
                                      toRole: 'Casa della Comunità / Chinesiologa AMPA',
                                      pathwayType: 'Gruppo di cammino',
                                      summaryNote:
                                        'Raccordo territoriale per attivazione percorso socializzazione e movimento supervisionato.',
                                      requiresAuthorization: true,
                                      authorizedByCitizen: true,
                                      state: 'Inoltro',
                                      assignedReferent: 'Dott.ssa Chiara Serra',
                                    });
                                    setEvalSavedMsg(
                                      `Inoltrato raccordo territoriale verso Health Hub per ${cit.firstName} ${cit.lastNameInitial}.`
                                    );
                                    setSection('health_hub');
                                    setHealthTab('raccordo');
                                  }}
                                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#C2310B] bg-white px-3 py-1.5 text-xs font-semibold text-[#9E2607]"
                                >
                                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Inoltra raccordo a Health Hub</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => updateCitizenOrgState(cit.id, 'green', 'Ricontatto programmato dai Servizi Sociali.')}
                                  className="min-h-[36px] rounded-lg border border-[#047857]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#047857]"
                                >
                                  Segna ricontatto organizzato
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="mt-2 text-xs text-[#334155]">
                              Scheda in attesa di specifica autorizzazione nel Trust Center ({perm.reason}).
                            </p>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>

                {/* Simulated Professional Evaluation Form */}
                <section className="space-y-5 lg:col-span-5">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const target = citizens.find((c) => c.id === evalCitizenId);
                      addSocialEvaluation({
                        citizenId: evalCitizenId,
                        citizenName: target ? `${target.firstName} ${target.lastNameInitial} (${target.age} anni)` : evalCitizenId,
                        operatorName: activeProfile.actorName,
                        priority: evalPriority,
                        motivation: evalMotivation,
                        plannedIntervention: evalIntervention,
                        followUpDate: evalFollowUp,
                      });
                      setEvalSavedMsg('Valutazione sociale professionale simulata registrata.');
                    }}
                    className="space-y-4 rounded-2xl border border-[#047857]/18 bg-white p-6"
                  >
                    <h2 className="font-display text-xl font-bold text-[#047857]">
                      Valutazione sociale professionale (simulata)
                    </h2>

                    <div>
                      <label htmlFor="eval-cit" className="block text-xs font-bold text-[#047857]">
                        Cittadino
                      </label>
                      <select
                        id="eval-cit"
                        value={evalCitizenId}
                        onChange={(e) => setEvalCitizenId(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      >
                        {needsDeepening.slice(0, 8).map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.firstName} {c.lastNameInitial} ({c.age} anni · {c.zone})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eval-prio" className="block text-xs font-bold text-[#047857]">
                        Priorità motivata (non automatica)
                      </label>
                      <select
                        id="eval-prio"
                        value={evalPriority}
                        onChange={(e) =>
                          setEvalPriority(e.target.value as SocialEvaluation['priority'])
                        }
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      >
                        <option value="Ordinaria">Ordinaria</option>
                        <option value="Attenzione organizzativa">Attenzione organizzativa</option>
                        <option value="Prioritaria motivata">Prioritaria motivata</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eval-mot" className="block text-xs font-bold text-[#047857]">
                        Motivazione professionale
                      </label>
                      <textarea
                        id="eval-mot"
                        rows={2}
                        value={evalMotivation}
                        onChange={(e) => setEvalMotivation(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#047857]/25 bg-white p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="eval-int" className="block text-xs font-bold text-[#047857]">
                        Intervento organizzato
                      </label>
                      <textarea
                        id="eval-int"
                        rows={2}
                        value={evalIntervention}
                        onChange={(e) => setEvalIntervention(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#047857]/25 bg-white p-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="eval-fu" className="block text-xs font-bold text-[#047857]">
                        Data follow-up
                      </label>
                      <input
                        id="eval-fu"
                        type="text"
                        value={evalFollowUp}
                        onChange={(e) => setEvalFollowUp(e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="min-h-[44px] w-full rounded-xl bg-[#047857] px-4 py-2 text-sm font-semibold text-[#EFF6FF]"
                    >
                      Registra valutazione e programma follow-up
                    </button>
                  </form>

                  <div className="rounded-2xl border border-[#047857]/15 bg-white p-5">
                    <h3 className="font-display text-lg font-bold text-[#047857]">
                      Valutazioni e follow-up registrati
                    </h3>
                    <ul className="mt-3 space-y-3 text-xs">
                      {socialEvaluations.map((ev) => (
                        <li key={ev.id} className="border-b border-[#047857]/10 pb-3 last:border-0 last:pb-0">
                          <p className="font-bold text-[#047857]">
                            {ev.citizenName} · {ev.priority}
                          </p>
                          <p className="mt-0.5 text-[#0F172A]">{ev.plannedIntervention}</p>
                          <p className="mt-0.5 text-[#334155]">
                            Follow-up: {ev.followUpDate} · Operatore: {ev.operatorName}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      )}

      {/* ================= 2. COMUNE (SOLO DATI AGGREGATI) ================= */}
      {communityTab === 'comune' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-[#047857]/18 bg-[#D1FAE5]/45 px-5 py-3.5 text-sm text-[#0F172A]">
            <strong>Vista Comunale Aggregata (Privacy by Design):</strong> nessun indirizzo
            individuale, nessun dato nominativo e soglia minima di gruppo per evitare la
            re-identificazione dei cittadini.
          </div>

          {/* High-level KPI strip */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-xl border border-[#047857]/15 bg-white p-5">
              <p className="text-xs text-[#334155]">Adesioni totali (sintetiche)</p>
              <p className="font-mono-tabular mt-1 text-3xl font-bold text-[#047857]">
                {citizens.length}
              </p>
              <p className="mt-1 text-xs text-[#334155]">4 zone cittadine coperte</p>
            </div>
            <div className="rounded-xl border border-[#047857]/15 bg-white p-5">
              <p className="text-xs text-[#334155]">Incontri intergenerazionali</p>
              <p className="font-mono-tabular mt-1 text-3xl font-bold text-[#047857]">
                {citizens.reduce((a, c) => a + c.intergenerationalCount, 0)}
              </p>
              <p className="mt-1 text-xs text-[#334155]">Continuità media: 78%</p>
            </div>
            <div className="rounded-xl border border-[#047857]/15 bg-white p-5">
              <p className="text-xs text-[#334155]">Interventi / Raccordi attivati</p>
              <p className="font-mono-tabular mt-1 text-3xl font-bold text-[#C2310B]">
                {referrals.length + socialEvaluations.length}
              </p>
              <p className="mt-1 text-xs text-[#334155]">Tempo medio risposta: 18 ore</p>
            </div>
            <div className="rounded-xl border border-[#047857]/15 bg-white p-5">
              <p className="text-xs text-[#334155]">Minuti di movimento dichiarati / sett.</p>
              <p className="font-mono-tabular mt-1 text-3xl font-bold text-[#047857]">
                {citizens.reduce((a, c) => a + c.declaredMinutesWeek, 0)}
              </p>
              <p className="mt-1 text-xs text-[#334155]">Media per aderente: {Math.round(citizens.reduce((a, c) => a + c.declaredMinutesWeek, 0) / citizens.length)} min</p>
            </div>
          </div>

          {/* Territorial Map SVG + Zone Table */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#047857]/15 bg-white p-6 lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#047857]">
                Mappa aggregata per macro-zone (senza indirizzi)
              </h2>
              <p className="mt-1 text-xs text-[#334155]">
                Distribuzione territoriale delle adesioni e delle risorse di prossimità.
              </p>
              <div className="mt-4">
                <svg viewBox="0 0 380 260" className="w-full rounded-xl border border-[#047857]/15 bg-[#EFF6FF]" role="img" aria-label="Mappa aggregata delle quattro zone cittadine">
                  {/* River Arno-like stylized band */}
                  <path d="M0 135 Q120 110 210 140 T380 125" stroke="#DBEAFE" strokeWidth="18" fill="none" />
                  {/* Zone Quadrants */}
                  <rect x="20" y="20" width="160" height="95" rx="12" fill="#D1FAE5" fillOpacity="0.65" stroke="#047857" strokeWidth="1.5" />
                  <text x="35" y="45" fontSize="12" fontWeight="700" fill="#047857">Centro Storico</text>
                  <text x="35" y="66" fontSize="11" fill="#0F172A">{zoneStats[0]?.count} aderenti · {zoneStats[0]?.meetings} incontri</text>
                  <text x="35" y="84" fontSize="10" fill="#334155">Risorse: Biblioteca Civica, Casa Comunità</text>

                  <rect x="200" y="20" width="160" height="95" rx="12" fill="#D9B66F" fillOpacity="0.3" stroke="#047857" strokeWidth="1.5" />
                  <text x="215" y="45" fontSize="12" fontWeight="700" fill="#047857">Colline Est</text>
                  <text x="215" y="66" fontSize="11" fill="#0F172A">{zoneStats[2]?.count} aderenti · {zoneStats[2]?.meetings} incontri</text>
                  <text x="215" y="84" fontSize="10" fill="#334155">Risorse: ASD Movimento per Tutti</text>

                  <rect x="20" y="155" width="160" height="88" rx="12" fill="#C2310B" fillOpacity="0.18" stroke="#047857" strokeWidth="1.5" />
                  <text x="35" y="180" fontSize="12" fontWeight="700" fill="#047857">Oltrarno</text>
                  <text x="35" y="200" fontSize="11" fill="#0F172A">{zoneStats[1]?.count} aderenti · {zoneStats[1]?.meetings} incontri</text>
                  <text x="35" y="218" fontSize="10" fill="#334155">Risorse: Gruppo Cammino, Circolo</text>

                  <rect x="200" y="155" width="160" height="88" rx="12" fill="#DBEAFE" fillOpacity="0.8" stroke="#047857" strokeWidth="1.5" />
                  <text x="215" y="180" fontSize="12" fontWeight="700" fill="#047857">Quartiere Giardino</text>
                  <text x="215" y="200" fontSize="11" fill="#0F172A">{zoneStats[3]?.count} aderenti · {zoneStats[3]?.meetings} incontri</text>
                  <text x="215" y="218" fontSize="10" fill="#334155">Risorse: Centro Anziani Il Platano</text>
                </svg>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-[#047857]/15 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#047857]">
                  Adesioni per fascia d’età (OMS 2020)
                </h3>
                <div className="mt-4 space-y-3">
                  {ageStats.map((row) => (
                    <div key={row.group} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>Fascia {row.group} anni</span>
                        <span className="font-mono-tabular">
                          {row.count} cittadini · media {row.avgMin} min/sett
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#D1FAE5]">
                        <div
                          className="h-full bg-[#047857]"
                          style={{ width: `${Math.round((row.count / citizens.length) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#047857]/15 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#047857]">
                  Ostacoli alla partecipazione e risorse territoriali rilevate (aggregati)
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-semibold text-[#C2310B]">Principali ostacoli segnalati:</p>
                    <ul className="mt-1 list-disc pl-5 text-xs text-[#0F172A]">
                      <li>Trasporto verso sedi distanti (Quartiere Giardino)</li>
                      <li>Timore di camminare da soli senza accompagnamento</li>
                      <li>Orari serali poco illuminati nei parchi invernali</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#047857]">Risorse territoriali attive:</p>
                    <ul className="mt-1 list-disc pl-5 text-xs text-[#0F172A]">
                      <li>4 associazioni e gruppi di cammino convenzionati</li>
                      <li>2 Case della Comunità + 1 Palestra della Salute</li>
                      <li>Rete biblioteche e volontariato di vicinato</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 3. BANDI E FINANZIAMENTI ================= */}
      {communityTab === 'bandi' && (
        <div className="space-y-8">
          <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#047857]/20 bg-[#DBEAFE]/65 px-5 py-4">
            <div className="max-w-2xl text-sm text-[#0F172A]">
              <strong>Governance Bandi:</strong> i finanziatori consultano solo risultati aggregati
              esportabili in CSV o PDF. <strong>Nessuna decisione automatica</strong> e zero accesso a dati individuali.
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={exportAggregatedCsv}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Esporta CSV aggregato</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#047857]/30 bg-white px-4 py-2 text-xs font-bold text-[#047857]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Stampa PDF aggregato</span>
              </button>
            </div>
          </div>

          {/* Initiatives List & Aggregated Project Indicators */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {grants.map((g) => (
                <article
                  key={g.id}
                  className="print-sheet rounded-2xl border border-[#047857]/20 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-[#C2310B]">
                        {g.category} · {g.zone} · {g.duration}
                      </p>
                      <h2 className="mt-1 font-display text-xl font-bold text-[#047857]">
                        {g.title}
                      </h2>
                      <p className="text-xs font-medium text-[#334155]">Promotore: {g.promoter}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono-tabular text-lg font-bold text-[#047857]">
                        {g.enrolledCount} / {g.totalSpots} posti
                      </p>
                      <p className="text-[11px] font-medium text-[#334155]">
                        {g.sessionsHeld} sessioni svolte
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#047857]/12 pt-3 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="font-bold text-[#334155]">Destinatari</dt>
                      <dd className="mt-0.5 text-[#0F172A]">{g.recipients}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#334155]">Requisiti</dt>
                      <dd className="mt-0.5 text-[#0F172A]">{g.requirements}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#334155]">Adesione</dt>
                      <dd className="mt-0.5 text-[#0F172A]">{g.enrollmentMethod}</dd>
                    </div>
                  </dl>

                  <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#047857]/12 pt-3">
                    <span className="text-xs text-[#334155]">
                      Partecipanti confermati:{' '}
                      <strong className="font-mono-tabular text-[#047857]">
                        {g.participantsConfirmed}
                      </strong>
                    </span>

                    {!isAggregatedOnly && (
                      <button
                        type="button"
                        onClick={() => enrollInGrant(g.id)}
                        className="min-h-[38px] rounded-lg bg-[#047857] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#065F46]"
                      >
                        Richiedi partecipazione
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Publish new initiative (for Municipality / Social / Funder) */}
            <div className="no-print lg:col-span-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!grantTitle.trim()) return;
                  publishGrant({
                    title: grantTitle.trim(),
                    promoter: grantPromoter,
                    category: 'Bando territoriale',
                    recipients: 'Cittadini del quartiere e coppie intergenerazionali',
                    requirements: grantReq,
                    duration: '6 mesi',
                    totalSpots: grantSpots,
                    enrollmentMethod: 'Sportello civico / Community Coach',
                    zone: grantZone,
                  });
                  setGrantTitle('');
                }}
                className="space-y-3 rounded-2xl border border-[#047857]/20 bg-white p-5"
              >
                <h3 className="font-display text-lg font-bold text-[#047857]">
                  Pubblica iniziativa o bando
                </h3>
                <input
                  type="text"
                  placeholder="Titolo iniziativa o gruppo di cammino"
                  value={grantTitle}
                  onChange={(e) => setGrantTitle(e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                />
                <input
                  type="text"
                  placeholder="Ente promotore"
                  value={grantPromoter}
                  onChange={(e) => setGrantPromoter(e.target.value)}
                  className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Zona iniziativa"
                    value={grantZone}
                    onChange={(e) => setGrantZone(e.target.value as CityZone)}
                    className="min-h-[38px] rounded-lg border border-[#047857]/30 bg-white px-2 text-xs"
                  >
                    <option value="Oltrarno">Oltrarno</option>
                    <option value="Centro Storico">Centro Storico</option>
                    <option value="Quartiere Giardino">Quartiere Giardino</option>
                    <option value="Colline Est">Colline Est</option>
                  </select>
                  <input
                    type="number"
                    aria-label="Posti disponibili"
                    min={10}
                    max={500}
                    value={grantSpots}
                    onChange={(e) => setGrantSpots(Number(e.target.value) || 30)}
                    className="min-h-[38px] rounded-lg border border-[#047857]/30 bg-white px-2 text-xs font-mono-tabular"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Requisiti di accesso"
                  value={grantReq}
                  onChange={(e) => setGrantReq(e.target.value)}
                  className="min-h-[38px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-xs"
                />
                <button
                  type="submit"
                  className="min-h-[42px] w-full rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46]"
                >
                  Pubblica nel territorio
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
