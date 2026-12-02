import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  FileWarning,
  Lock,
  ShieldAlert,
  ShieldCheck,
  UserX,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { DataCategory, GdprRightRequest, UserRole } from '../types';

const CATEGORY_OPTIONS: { id: DataCategory; label: string }[] = [
  { id: 'contatto_organizzativo', label: 'Stato organizzativo contatti (Verde/Giallo/Rosso)' },
  { id: 'diario_attivita', label: 'Diario attività condivise' },
  { id: 'movimento_benessere', label: 'Riepilogo movimento e benessere' },
  { id: 'richieste_supporto', label: 'Richieste esplicite di supporto' },
  { id: 'raccordo_sociosanitario', label: 'Raccordo sociosanitario' },
];

export const TrustCenterView: React.FC = () => {
  const {
    activeCitizen,
    activeProfile,
    authorizations,
    consents,
    accessLog,
    gdprRequests,
    toggleAuthorization,
    addAuthorization,
    updateConsentChoices,
    submitGdprRight,
    checkPermission,
    switchRole,
  } = useAppState();

  const [noticeMode, setNoticeMode] = useState<'breve' | 'completa'>('breve');
  const [newRole, setNewRole] = useState<UserRole>('coach');
  const [newPurpose, setNewPurpose] = useState('Organizzazione incontri settimanali di prossimità');
  const [newDuration, setNewDuration] = useState('30/06/2027');
  const [newCategories, setNewCategories] = useState<DataCategory[]>(['contatto_organizzativo']);
  const [showPreview, setShowPreview] = useState(false);

  const [rightType, setRightType] = useState<GdprRightRequest['type']>('Accesso (Art. 15)');
  const [rightNote, setRightNote] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const citizenConsent = consents[activeCitizen.id] || {
    citizenId: activeCitizen.id,
    policyVersion: 'v2.1-DEMO (Novembre 2026)',
    lastUpdated: '02/12/2026',
    voluntaryParticipation: false,
    privacyNoticeRead: false,
    processingConsent: false,
    researchParticipation: false,
  };

  const citizenAuths = authorizations.filter((a) => a.citizenId === activeCitizen.id);
  const citizenLogs = accessLog.filter(
    (l) => l.targetCitizenId === activeCitizen.id || activeProfile.isInstitutional
  );

  const roleLabels: Record<UserRole, { name: string; org: string }> = {
    citizen: { name: 'Cittadino', org: 'Diretto' },
    family: { name: 'Luca Conti / Anna Verdi', org: 'Famiglia e vicinato' },
    coach: { name: 'Elena Marchetti', org: 'Community Coach SOCIALIADI' },
    social_worker: { name: 'Francesca Neri', org: 'Servizi Sociali Comunali' },
    municipality: { name: 'Amministrazione Comunale', org: 'Solo aggregati' },
    health_pro: { name: 'Dr. Marco Bellini', org: 'Casa della Comunità' },
    kinesiologist: { name: 'Dott.ssa Chiara Serra', org: 'Chinesiologa AMPA' },
    asl_hospital: { name: 'Dr.ssa Giulia Rinaldi', org: 'ASL / Ospedale' },
    funder: { name: 'Fondazione Territorio Solidale', org: 'Solo aggregati' },
    researcher: { name: 'Prof. Lorenzo Gallo', org: 'Research Observatory' },
  };

  const matrixRoles: UserRole[] = [
    'family',
    'coach',
    'social_worker',
    'health_pro',
    'kinesiologist',
    'municipality',
    'funder',
    'researcher',
  ];

  const handleConfirmNewAuth = () => {
    const info = roleLabels[newRole];
    addAuthorization({
      citizenId: activeCitizen.id,
      recipientRole: newRole,
      recipientName: info.name,
      organization: info.org,
      purpose: newPurpose,
      categories: newCategories,
      expiresAt: newDuration,
    });
    setShowPreview(false);
    setFeedback(`Autorizzazione selettiva registrata verso ${info.name}.`);
  };

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-10 sm:px-6 sm:py-8">
      {/* Header */}
      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-7">
        <p className="text-xs font-semibold text-[#C2310B]">
          Trust Center · Privacy by Design & Privacy by Default
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-[#047857] sm:text-4xl">
          I miei dati, le mie scelte — {activeCitizen.firstName} {activeCitizen.lastNameInitial}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#334155] sm:text-base">
          Gli accessi sono impostati su <strong>negato per impostazione predefinita</strong>. Nessun
          pulsante «Accetto tutto», nessun consenso facoltativo preselezionato, nessun dato sanitario
          reale raccolto.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-[#047857]/25 bg-[#D1FAE5]/65 px-5 py-3.5 text-sm font-semibold text-[#047857]"
        >
          {feedback}
        </div>
      )}

      {/* 1. Short & Complete Privacy Notice */}
      <section
        aria-labelledby="informativa-heading"
        className="rounded-2xl border border-[#047857]/18 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#047857]/12 pb-4">
          <div>
            <h2 id="informativa-heading" className="font-display text-2xl font-bold text-[#047857]">
              Informativa chiara e accessibile ({citizenConsent.policyVersion})
            </h2>
            <p className="text-xs text-[#334155]">
              Riferimenti: Reg. UE 2016/679 (GDPR), D.Lgs. 196/2003, Chiarimenti Garante 7 marzo 2019 e Compendio Garante marzo 2024.
            </p>
          </div>
          <div className="inline-flex rounded-lg bg-[#D1FAE5]/50 p-1">
            <button
              type="button"
              onClick={() => setNoticeMode('breve')}
              className={`min-h-[36px] rounded-md px-3 text-xs font-semibold ${
                noticeMode === 'breve' ? 'bg-white text-[#047857] shadow-sm' : 'text-[#334155]'
              }`}
            >
              Informativa breve
            </button>
            <button
              type="button"
              onClick={() => setNoticeMode('completa')}
              className={`min-h-[36px] rounded-md px-3 text-xs font-semibold ${
                noticeMode === 'completa' ? 'bg-white text-[#047857] shadow-sm' : 'text-[#334155]'
              }`}
            >
              Informativa completa
            </button>
          </div>
        </div>

        {noticeMode === 'breve' ? (
          <div className="mt-4 grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
            <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF]/60 p-4">
              <p className="font-bold text-[#047857]">Cosa fa questa demo</p>
              <p className="mt-1 text-xs text-[#0F172A]">
                Simula con dati sintetici una rete di prossimità sociale, movimento e raccordo territoriale.
              </p>
            </div>
            <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF]/60 p-4">
              <p className="font-bold text-[#047857]">Cosa NON fa</p>
              <p className="mt-1 text-xs text-[#0F172A]">
                Zero referti, zero GPS, zero indirizzi, zero registrazioni ambientali e nessuna pubblicità.
              </p>
            </div>
            <div className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF]/60 p-4">
              <p className="font-bold text-[#047857]">Chi decide</p>
              <p className="mt-1 text-xs text-[#0F172A]">
                Tu scegli destinatario, categorie e durata di ogni permesso, revocabile all’istante.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3 rounded-xl bg-white p-5 text-xs leading-relaxed text-[#0F172A]">
            <p>
              <strong>Basi giuridiche distinte (non consenso universale):</strong> in un’eventuale
              produzione, l’adesione alle attività di comunità, gli obblighi di legge, l’interesse
              pubblico/compito istituzionale dei servizi sociali e comunali (art. 6 GDPR), e i
              trattamenti in ambito sanitario (art. 6 e art. 9, par. 2, lett. h GDPR, chiarimenti
              Garante 7/3/2019) seguono basi giuridiche separate e non vengono unificati in un’unica
              casella.
            </p>
            <p>
              <strong>Tutela di minori e persone rappresentate:</strong> per i minori (es. Sofia, 12
              anni) si applicano le soglie e condizioni del D.Lgs. 196/2003 (art. 2-quinquies) e del
              GDPR per servizi digitali, ricerca e prestazioni sanitarie; i caregiver o familiari non
              ottengono accesso automatico a informazioni sanitarie.
            </p>
            <p>
              <strong>Effetti della revoca:</strong> la revoca blocca immediatamente gli accessi
              successivi, non pregiudica la liceità dei trattamenti precedenti né elimina eventuali
              obblighi legali di conservazione.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 font-semibold text-[#047857]">
              <a
                href="https://eur-lex.europa.eu/eli/reg/2016/679/oj"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Regolamento UE 2016/679 (EUR-Lex)
              </a>
              <a
                href="https://www.garanteprivacy.it/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Garante per la protezione dei dati personali
              </a>
            </div>
          </div>
        )}
      </section>

      {/* 2. Granular Consent Choices (NO "Accept All", NO pre-selected optional consent) */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-[#047857]/18 bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-[#047857]">
            Registro delle scelte e basi distinte
          </h2>
          <p className="text-xs text-[#334155]">
            Ultimo aggiornamento: {citizenConsent.lastUpdated} · Versione {citizenConsent.policyVersion}
          </p>

          <div className="space-y-3 text-sm">
            <label className="flex items-start gap-3 rounded-xl border border-[#047857]/15 bg-white p-3.5">
              <input
                type="checkbox"
                checked={citizenConsent.voluntaryParticipation}
                onChange={(e) =>
                  updateConsentChoices(activeCitizen.id, {
                    voluntaryParticipation: e.target.checked,
                  })
                }
                className="mt-1 h-4 w-4"
              />
              <span>
                <strong>1. Adesione volontaria al progetto SOCIALIADI</strong>
                <span className="block text-xs text-[#334155]">
                  Partecipazione libera e revocabile alle attività di comunità.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-[#047857]/15 bg-white p-3.5">
              <input
                type="checkbox"
                checked={citizenConsent.privacyNoticeRead}
                onChange={(e) =>
                  updateConsentChoices(activeCitizen.id, {
                    privacyNoticeRead: e.target.checked,
                  })
                }
                className="mt-1 h-4 w-4"
              />
              <span>
                <strong>2. Presa visione dell’informativa</strong>
                <span className="block text-xs text-[#334155]">
                  Conferma di lettura distinta dal consenso (art. 13 GDPR).
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-[#047857]/15 bg-white p-3.5">
              <input
                type="checkbox"
                checked={citizenConsent.processingConsent}
                onChange={(e) =>
                  updateConsentChoices(activeCitizen.id, {
                    processingConsent: e.target.checked,
                  })
                }
                className="mt-1 h-4 w-4"
              />
              <span>
                <strong>3. Consenso specifico al trattamento organizzativo (quando richiesto)</strong>
                <span className="block text-xs text-[#334155]">
                  Facoltativo e non preselezionato per le funzioni di rete territoriale.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-[#047857]/15 bg-white p-3.5">
              <input
                type="checkbox"
                checked={citizenConsent.researchParticipation}
                onChange={(e) =>
                  updateConsentChoices(activeCitizen.id, {
                    researchParticipation: e.target.checked,
                  })
                }
                className="mt-1 h-4 w-4"
              />
              <span>
                <strong>4. Partecipazione facoltativa alla ricerca (Research Observatory)</strong>
                <span className="block text-xs text-[#334155]">
                  Scelta autonoma e separata: i ricercatori non accedono automaticamente a dati individuali.
                </span>
              </span>
            </label>

            <div className="rounded-xl border border-[#C2310B]/35 bg-[#EFF6FF] p-3.5 text-xs text-[#0F172A]">
              <strong>5. Consenso informato alle prestazioni sanitarie:</strong> gestito
              separatamente dai professionisti sanitari competenti (artt. 6 e 9 GDPR), mai
              sostituito da un flag applicativo.
            </div>
          </div>

          {activeCitizen.isMinor && (
            <div className="rounded-xl border border-[#047857] bg-[#DBEAFE] p-4 text-xs text-[#0F172A]">
              <strong>Protezione specifica minore ({activeCitizen.firstName}, {activeCitizen.age} anni):</strong>{' '}
              tutela attiva sotto responsabilità di <strong>{activeCitizen.guardianName}</strong>.
              Applicazione delle tutele italiane su servizi digitali (D.Lgs. 101/2018), ricerca e ambito sanitario.
            </div>
          )}
        </div>

        {/* Active Authorizations + Instant Revocation + Create New with Preview */}
        <div className="space-y-5 rounded-2xl border border-[#047857]/18 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#047857]">
              Autorizzazioni alla condivisione (Modifica e Revoca immediata)
            </h2>
          </div>

          <ul className="space-y-3">
            {citizenAuths.map((auth) => (
              <li
                key={auth.id}
                className={`rounded-xl border p-4 ${
                  auth.active
                    ? 'border-[#047857]/20 bg-white'
                    : 'border-[#C2310B]/40 bg-[#C2310B]/10'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#047857]">
                      {auth.recipientName} · {auth.organization}
                    </p>
                    <p className="text-xs text-[#334155]">{auth.purpose}</p>
                    <p className="mt-1 text-xs text-[#0F172A]">
                      Categorie: <strong>{auth.categories.join(', ')}</strong> · Scadenza:{' '}
                      <span className="font-mono-tabular">{auth.expiresAt}</span>
                    </p>
                  </div>

                  {auth.active ? (
                    <button
                      type="button"
                      onClick={() => {
                        toggleAuthorization(auth.id, false);
                        setFeedback(
                          `Autorizzazione verso ${auth.recipientName} REVOCATA. Gli accessi successivi sono ora bloccati.`
                        );
                      }}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#C2310B] bg-white px-3 py-1.5 text-xs font-semibold text-[#9E2607] hover:bg-[#C2310B] hover:text-white"
                    >
                      <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Revoca subito</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        toggleAuthorization(auth.id, true);
                        setFeedback(`Autorizzazione verso ${auth.recipientName} riattivata.`);
                      }}
                      className="min-h-[36px] rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-[#EFF6FF]"
                    >
                      Riattiva autorizzazione
                    </button>
                  )}
                </div>
                {!auth.active && (
                  <p className="mt-2 text-xs font-semibold text-[#9E2607]">
                    Revocata ({auth.revokedAt}): non pregiudica la liceità dei trattamenti precedenti né eventuali obblighi legali di conservazione.
                  </p>
                )}
              </li>
            ))}
          </ul>

          {/* Add new granular authorization with mandatory Preview */}
          <div className="border-t border-[#047857]/12 pt-4">
            <h3 className="text-sm font-bold text-[#047857]">
              Nuova autorizzazione selettiva con anteprima
            </h3>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <select
                aria-label="Destinatario"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as UserRole)}
                className="min-h-[38px] rounded-lg border border-[#047857]/25 bg-white px-2.5 text-xs"
              >
                <option value="coach">Elena Marchetti (Community Coach)</option>
                <option value="social_worker">Francesca Neri (Servizi Sociali)</option>
                <option value="health_pro">Dr. Marco Bellini (MMG)</option>
                <option value="kinesiologist">Dott.ssa Chiara Serra (Chinesiologa)</option>
              </select>
              <input
                type="text"
                aria-label="Durata autorizzazione"
                value={newDuration}
                onChange={(e) => setNewDuration(e.target.value)}
                className="min-h-[38px] rounded-lg border border-[#047857]/25 bg-white px-2.5 text-xs"
              />
            </div>
            <input
              type="text"
              aria-label="Finalità"
              value={newPurpose}
              onChange={(e) => setNewPurpose(e.target.value)}
              className="mt-2 min-h-[38px] w-full rounded-lg border border-[#047857]/25 bg-white px-3 text-xs"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((c) => {
                const checked = newCategories.includes(c.id);
                return (
                  <label key={c.id} className="inline-flex items-center gap-1.5 text-xs">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setNewCategories(
                          checked
                            ? newCategories.filter((x) => x !== c.id)
                            : [...newCategories, c.id]
                        )
                      }
                    />
                    <span>{c.label}</span>
                  </label>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="mt-3 min-h-[38px] rounded-lg border border-[#047857] bg-white px-4 py-1.5 text-xs font-semibold text-[#047857]"
            >
              {showPreview ? 'Chiudi anteprima' : 'Anteprima prima della conferma'}
            </button>

            {showPreview && (
              <div className="mt-3 space-y-2 rounded-xl border border-[#047857] bg-white p-4 text-xs">
                <p className="font-bold text-[#047857]">
                  Anteprima autorizzazione per {activeCitizen.firstName}:
                </p>
                <p>
                  <strong>Chi:</strong> {roleLabels[newRole].name} ({roleLabels[newRole].org})
                  <br />
                  <strong>Cosa:</strong> {newCategories.join(', ')}
                  <br />
                  <strong>Perché:</strong> {newPurpose}
                  <br />
                  <strong>Fino al:</strong> {newDuration}
                </p>
                <button
                  type="button"
                  onClick={handleConfirmNewAuth}
                  className="min-h-[38px] rounded-lg bg-[#047857] px-4 py-1.5 font-semibold text-white"
                >
                  Conferma autorizzazione
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Live Permission Matrix Table (Default-Deny) */}
      <section className="rounded-2xl border border-[#047857]/15 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#047857]/10 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#047857]">
              Matrice permessi in tempo reale per {activeCitizen.firstName} (Default: Negato)
            </h2>
            <p className="text-xs text-[#334155]">
              Calcolata su ruolo, finalità, organizzazione, relazione professionale, categorie informative e revoche attive.
            </p>
          </div>
          <button
            type="button"
            onClick={() => switchRole('coach')}
            className="min-h-[36px] rounded-lg border border-[#047857]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#047857]"
          >
            Verifica vista Community Coach
          </button>
        </div>

        {/* Mobile Card View for Permission Matrix */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:hidden">
          {matrixRoles.map((r) => {
            const c1 = checkPermission(r, activeCitizen.id, 'contatto_organizzativo');
            const c2 = checkPermission(r, activeCitizen.id, 'diario_attivita');
            const c3 = checkPermission(r, activeCitizen.id, 'movimento_benessere');
            const c4 = checkPermission(r, activeCitizen.id, 'raccordo_sociosanitario');
            const rows = [
              { label: 'Contatto org.', res: c1 },
              { label: 'Diario attività', res: c2 },
              { label: 'Movimento & Benessere', res: c3 },
              { label: 'Raccordo sociosanitario', res: c4 },
            ];
            return (
              <div key={r} className="rounded-xl border border-[#047857]/18 bg-[#F8FAFC] p-3.5 text-xs">
                <p className="font-display text-sm font-bold text-[#047857]">{roleLabels[r].name}</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {rows.map((item) => (
                    <div key={item.label} className="rounded-lg bg-white p-2">
                      <p className="text-[11px] font-medium text-[#475569]">{item.label}</p>
                      <p
                        className={`font-bold ${
                          item.res.allowed ? 'text-[#047857]' : 'text-[#9E2607]'
                        }`}
                      >
                        {item.res.allowed ? 'Consentito' : 'Negato'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table View */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#047857]/20 text-[#334155]">
                <th className="py-2 pr-4 font-semibold">Ruolo / Attore</th>
                <th className="py-2 px-3 font-semibold">Contatto organizzativo</th>
                <th className="py-2 px-3 font-semibold">Diario attività</th>
                <th className="py-2 px-3 font-semibold">Movimento & Benessere</th>
                <th className="py-2 px-3 font-semibold">Raccordo sociosanitario</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#047857]/10">
              {matrixRoles.map((r) => {
                const c1 = checkPermission(r, activeCitizen.id, 'contatto_organizzativo');
                const c2 = checkPermission(r, activeCitizen.id, 'diario_attivita');
                const c3 = checkPermission(r, activeCitizen.id, 'movimento_benessere');
                const c4 = checkPermission(r, activeCitizen.id, 'raccordo_sociosanitario');
                return (
                  <tr key={r} className="hover:bg-white/60">
                    <td className="py-2.5 pr-4 font-bold text-[#047857]">
                      {roleLabels[r].name}
                    </td>
                    {[c1, c2, c3, c4].map((res, idx) => (
                      <td key={idx} className="py-2.5 px-3">
                        <span
                          title={res.reason}
                          className={`font-semibold ${
                            res.allowed ? 'text-[#047857]' : 'text-[#9E2607]'
                          }`}
                        >
                          {res.allowed ? 'Consentito' : 'Negato'}
                        </span>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Access Audit Log + GDPR Rights + Production Governance Checklist */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-[#047857]/20 bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-[#047857]">
            Registro dimostrativo degli accessi
          </h2>
          <ul className="max-h-[300px] space-y-2.5 overflow-y-auto pr-1 text-xs">
            {citizenLogs.map((log) => (
              <li key={log.id} className="rounded-xl border border-[#047857]/15 bg-[#EFF6FF]/45 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#047857]">
                    {log.actorName} · {log.category}
                  </span>
                  <span
                    className={`font-bold ${
                      log.outcome === 'Consentito' ? 'text-[#047857]' : 'text-[#C2310B]'
                    }`}
                  >
                    {log.outcome}
                  </span>
                </div>
                <p className="mt-1 text-[#0F172A]">{log.purpose}</p>
                <p className="mt-0.5 font-medium text-[#334155]">
                  {log.timestamp} — {log.reason}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#047857]/20 bg-white p-6 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-[#047857]">
            Esercizio diritti GDPR (Artt. 15–22)
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitGdprRight(
                activeCitizen.id,
                rightType,
                rightNote || 'Richiesta dimostrativa registrata dal cittadino.'
              );
              setRightNote('');
              setFeedback(`Richiesta ${rightType} registrata nel registro dimostrativo.`);
            }}
            className="space-y-3"
          >
            <select
              aria-label="Tipo di diritto"
              value={rightType}
              onChange={(e) => setRightType(e.target.value as GdprRightRequest['type'])}
              className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
            >
              <option value="Accesso (Art. 15)">Accesso ai propri dati (Art. 15)</option>
              <option value="Rettifica (Art. 16)">Rettifica dati inesatti (Art. 16)</option>
              <option value="Cancellazione (Art. 17)">Cancellazione (Art. 17)</option>
              <option value="Limitazione (Art. 18)">Limitazione del trattamento (Art. 18)</option>
            </select>
            <input
              type="text"
              placeholder="Dettaglio richiesta (es. rettifica recapito o cancellazione diario)"
              value={rightNote}
              onChange={(e) => setRightNote(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
            />
            <button
              type="submit"
              className="min-h-[40px] rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46]"
            >
              Invia richiesta diritti (Demo)
            </button>
          </form>

          {gdprRequests.length > 0 && (
            <ul className="space-y-2 border-t border-[#047857]/12 pt-3 text-xs">
              {gdprRequests.map((r) => (
                <li key={r.id} className="flex justify-between">
                  <span className="text-[#0F172A]">
                    <strong>{r.type}</strong> — {r.note}
                  </span>
                  <span className="font-bold text-[#047857]">{r.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 5. Mandatory Future Production Governance Requirements */}
      <section className="rounded-2xl border border-[#C2310B]/40 bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-[#047857]">
          Requisiti per futura messa in produzione (Governance & Sicurezza)
        </h2>
        <p className="mt-1 text-sm text-[#0F172A]">
          Prototipo dimostrativo con dati sintetici in locale:{' '}
          <strong>non è conforme al GDPR, certificato o dispositivo medico</strong>, né usa localStorage per dati sanitari reali.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Identificazione formale di Titolari, Responsabili (art. 28) e autorizzati',
            'Basi giuridiche distinte per ogni finalità (artt. 6 e 9 GDPR)',
            'Accordi tra enti (Comune, ASL, ETS, associazioni)',
            'Valutazione d’impatto (DPIA, art. 35 GDPR)',
            'Autenticazione forte (SPID / CIE) e MFA',
            'Verifica qualifiche professionali (albi / ordini / AMPA)',
            'Controllo accessi lato server (RBAC + ABAC) e separazione dati',
            'Crittografia a riposo e in transito + audit log immutabili',
            'Conservazione, gestione incidenti e test di sicurezza periodici',
          ].map((req) => (
            <div key={req} className="rounded-lg border border-[#047857]/20 bg-[#EFF6FF]/55 p-3 font-medium text-[#0F172A]">
              {req}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
