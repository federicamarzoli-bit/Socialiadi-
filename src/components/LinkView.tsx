import React, { useState } from 'react';
import {
  Ban,
  Calendar,
  CheckCircle2,
  Clock,
  Handshake,
  Link2,
  Lock,
  QrCode,
  ShieldAlert,
  UserPlus,
  Users,
} from 'lucide-react';
import { ILLUSTRATIONS } from '../constants/assets';
import { useAppState } from '../context/AppStateContext';
import { CityZone } from '../types';
import { IllustratedFrame } from './IllustratedFrame';

const SimpleQrSvg: React.FC<{ seed: string }> = ({ seed }) => {
  // Deterministic non-network SVG QR-like pattern for demo invite
  const cells: boolean[] = [];
  for (let i = 0; i < 49; i++) {
    const ch = seed.charCodeAt(i % seed.length) + i * 7;
    cells.push(ch % 3 !== 0);
  }
  return (
    <svg viewBox="0 0 90 90" className="h-20 w-20 rounded border border-[#047857]/20 bg-white p-1.5" aria-label={`QR invito ${seed}`}>
      <rect x="4" y="4" width="20" height="20" fill="none" stroke="#047857" strokeWidth="4" />
      <rect x="10" y="10" width="8" height="8" fill="#047857" />
      <rect x="66" y="4" width="20" height="20" fill="none" stroke="#047857" strokeWidth="4" />
      <rect x="72" y="10" width="8" height="8" fill="#047857" />
      <rect x="4" y="66" width="20" height="20" fill="none" stroke="#047857" strokeWidth="4" />
      <rect x="10" y="72" width="8" height="8" fill="#047857" />
      {cells.map((on, idx) => {
        const r = Math.floor(idx / 7);
        const c = idx % 7;
        if ((r < 3 && c < 3) || (r < 3 && c > 4) || (r > 4 && c < 3)) return null;
        return on ? (
          <rect key={idx} x={14 + c * 9} y={14 + r * 9} width="6" height="6" fill="#047857" />
        ) : null;
      })}
    </svg>
  );
};

export const LinkView: React.FC = () => {
  const {
    activeProfile,
    activeCitizen,
    citizens,
    circleMembers,
    invites,
    createInviteToken,
    revokeInviteToken,
    territorialOrgs,
    joinTerritorialOrg,
    requestTerritorialReferent,
    timeBank,
    addTimeBankOffer,
    confirmTimeBankExchange,
    checkPermission,
    updateCitizenOrgState,
    rescheduleMeeting,
    createReferral,
    setSection,
    setLifeTab,
  } = useAppState();

  const [selectedCircleId, setSelectedCircleId] = useState<string>(circleMembers[0]?.id || '');
  const [teamName, setTeamName] = useState('Squadra Merenda e Passeggiata');
  const [coachFeedback, setCoachFeedback] = useState<string | null>(null);
  const [newOfferKind, setNewOfferKind] = useState<'Offerta' | 'Richiesta'>('Offerta');
  const [newOfferTitle, setNewOfferTitle] = useState('');
  const [newOfferDesc, setNewOfferDesc] = useState('');
  const [newOfferZone, setNewOfferZone] = useState<CityZone>('Oltrarno');

  const citizenCircle = circleMembers.filter((m) => m.citizenId === 'cit-maria');
  const selectedCircleMember =
    citizenCircle.find((m) => m.id === selectedCircleId) || citizenCircle[0];

  const isCoachView = activeProfile.role === 'coach';

  // Coach authorized citizens check (using real Trust Center permission matrix)
  const keyCitizensForCoach = citizens.filter((c) =>
    ['cit-maria', 'cit-giovanni', 'cit-luca', 'cit-anna', 'cit-sofia'].includes(c.id)
  );

  // Symbolic credits calculation (non-monetary, never gates participation)
  const confirmedExchanges = timeBank.filter((t) => t.status === 'Confermato').length;

  if (activeProfile.aggregatedOnly) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-[#C2310B]/40 bg-white p-8">
          <h1 className="font-display text-2xl font-bold text-[#047857]">
            Accesso rete individuale non consentito per {activeProfile.label}
          </h1>
          <p className="mt-3 text-base text-[#0F172A]">
            Per proteggere la riservatezza dei cittadini, i profili con funzioni programmatorie o di
            finanziamento consultano solo indicatori aggregati in Community Hub e Il valore della comunità.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-10 sm:px-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-[#C2310B]">Pilastro 03 · LINK — Creare legami</p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            {isCoachView
              ? 'Dashboard Community Coach — Elena Marchetti'
              : 'Cerchio di comunità, inviti e Banca del Tempo'}
          </h1>
          <p className="text-sm text-[#334155] sm:text-base">
            {isCoachView
              ? 'Gestisci le richieste autorizzate, organizza i ricontatti e raccorda cittadini e territorio senza diagnosi né accesso a dati sanitari.'
              : 'Il cittadino al centro della propria rete tra familiari, giovani, vicini, volontari e associazioni territoriali.'}
          </p>
        </div>
      </div>

      {/* ================= COMMUNITY COACH DASHBOARD ================= */}
      {(isCoachView || activeProfile.role === 'social_worker') && (
        <section
          aria-labelledby="coach-dash-heading"
          className="space-y-5 rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#047857]/12 pb-4">
            <div>
              <h2 id="coach-dash-heading" className="font-display text-2xl font-bold text-[#047857]">
                Richieste e rete autorizzata dal Trust Center
              </h2>
              <p className="text-xs text-[#334155]">
                Il Community Coach non effettua diagnosi né accede a documentazione sanitaria. Se un
                cittadino revoca l’autorizzazione, l’accesso viene bloccato all’istante.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSection('trust_center')}
              className="min-h-[38px] rounded-lg border border-[#047857]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#047857]"
            >
              Verifica matrice permessi
            </button>
          </div>

          {coachFeedback && (
            <div
              role="status"
              className="rounded-xl border border-[#047857]/25 bg-[#D1FAE5]/60 px-4 py-3 text-sm font-semibold text-[#047857]"
            >
              {coachFeedback}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {keyCitizensForCoach.map((cit) => {
              const permContact = checkPermission('coach', cit.id, 'contatto_organizzativo');
              const permHealth = checkPermission('coach', cit.id, 'movimento_benessere');
              return (
                <article
                  key={cit.id}
                  className={`rounded-xl border p-5 ${
                    permContact.allowed
                      ? 'border-[#047857]/18 bg-white'
                      : 'border-[#C2310B]/50 bg-[#C2310B]/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#047857]">
                        {cit.firstName} {cit.lastNameInitial} ({cit.age} anni · {cit.zone})
                      </h3>
                      <p className="text-xs text-[#334155]">
                        {permContact.allowed
                          ? `Ultimo contatto: ${cit.lastContactDate} · Prossimo: ${cit.nextMeetingDate}`
                          : 'Scheda oscurata per revoca o assenza di autorizzazione'}
                      </p>
                    </div>
                    {permContact.allowed ? (
                      <span className="text-xs font-semibold text-[#047857]">
                        {cit.orgState === 'green'
                          ? 'Verde · Programmato'
                          : cit.orgState === 'yellow'
                          ? 'Giallo · Da organizzare'
                          : 'Rosso · Richiesta contatto'}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9E2607]">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Accesso bloccato</span>
                      </span>
                    )}
                  </div>

                  {!permContact.allowed ? (
                    <div className="mt-4 rounded-lg border border-[#C2310B]/40 bg-white p-3 text-xs text-[#9E2607]">
                      <strong>Blocco GDPR attivo:</strong> {permContact.reason}
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {cit.supportRequestNote && (
                        <p className="rounded-lg bg-[#D9B66F]/25 px-3 py-2 text-xs text-[#0F172A]">
                          <strong>Richiesta ricevuta:</strong> {cit.supportRequestNote}
                        </p>
                      )}
                      <p className="text-[11px] text-[#334155]">
                        Accesso dati sanitari: <strong>Negato</strong> ({permHealth.reason})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            updateCitizenOrgState(
                              cit.id,
                              'green',
                              'Ricontatto telefonico organizzato da Elena Marchetti.'
                            );
                            setCoachFeedback(
                              `Ricontatto confermato per ${cit.firstName} ${cit.lastNameInitial}.`
                            );
                          }}
                          className="min-h-[36px] rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-[#EFF6FF]"
                        >
                          Organizza ricontatto (Verde)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            rescheduleMeeting(
                              cit.id,
                              'Venerdì, 10:30',
                              'Passeggiata delle Tre Domande'
                            );
                            setCoachFeedback(
                              `Proposto incontro a ${cit.firstName} per Venerdì 10:30.`
                            );
                          }}
                          className="min-h-[36px] rounded-lg border border-[#047857]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#047857]"
                        >
                          Proponi attività / Riprogramma
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            createReferral({
                              citizenId: cit.id,
                              citizenName: `${cit.firstName} ${cit.lastNameInitial}`,
                              fromRole: 'Community Coach (Elena Marchetti)',
                              toRole: 'Servizi Sociali / Casa della Comunità',
                              pathwayType: 'Gruppo di cammino',
                              summaryNote: 'Richiesta di raccordo territoriale avviata con consenso.',
                              requiresAuthorization: true,
                              authorizedByCitizen: true,
                              state: 'Proposta',
                              assignedReferent: 'Francesca Neri',
                            });
                            setCoachFeedback(
                              `Richiesta di raccordo territoriale inviata per ${cit.firstName}.`
                            );
                          }}
                          className="min-h-[36px] rounded-lg border border-[#C2310B] bg-white px-3 py-1.5 text-xs font-semibold text-[#9E2607]"
                        >
                          Raccordo servizi
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= INTERACTIVE COMMUNITY CIRCLE & INVITES ================= */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Interactive SVG Community Circle */}
        <div className="space-y-4 rounded-2xl border border-[#047857]/15 bg-white p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#047857]">
                Cerchio di comunità interattivo
              </h2>
              <p className="text-xs text-[#334155]">
                Tocca una persona attorno al cittadino per vederne il ruolo nella rete.
              </p>
            </div>
            <Users className="h-5 w-5 text-[#047857]" aria-hidden="true" />
          </div>

          <div className="flex justify-center">
            <svg viewBox="0 0 360 320" className="w-full max-w-[380px]" role="img" aria-label="Cerchio interattivo della rete attorno a Maria">
              {/* Concentric soft rings */}
              <circle cx="180" cy="160" r="118" fill="#D1FAE5" fillOpacity="0.35" stroke="#047857" strokeOpacity="0.2" strokeDasharray="4 4" />
              <circle cx="180" cy="160" r="76" fill="#EFF6FF" stroke="#047857" strokeOpacity="0.2" />

              {/* Spokes and nodes */}
              {citizenCircle.map((member, index) => {
                const angle = (index / citizenCircle.length) * Math.PI * 2 - Math.PI / 2;
                const x = 180 + Math.cos(angle) * 112;
                const y = 160 + Math.sin(angle) * 112;
                const isSelected = selectedCircleMember?.id === member.id;
                return (
                  <g
                    key={member.id}
                    onClick={() => setSelectedCircleId(member.id)}
                    className="cursor-pointer"
                  >
                    <line x1="180" y1="160" x2={x} y2={y} stroke="#047857" strokeOpacity="0.3" strokeWidth="1.5" />
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 26 : 22}
                      fill={isSelected ? '#047857' : '#FFFFFF'}
                      stroke={isSelected ? '#D9B66F' : '#047857'}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 3}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill={isSelected ? '#EFF6FF' : '#047857'}
                    >
                      {member.roleLabel}
                    </text>
                  </g>
                );
              })}

              {/* Center Citizen */}
              <circle cx="180" cy="160" r="36" fill="#C2310B" stroke="#047857" strokeWidth="2.5" />
              <text x="180" y="157" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
                {activeCitizen.firstName}
              </text>
              <text x="180" y="172" textAnchor="middle" fontSize="9" fill="#EFF6FF">
                {activeCitizen.age} anni
              </text>
            </svg>
          </div>

          {selectedCircleMember && (
            <div className="rounded-xl border border-[#047857]/15 bg-white p-4 text-sm">
              <p className="font-bold text-[#047857]">
                {selectedCircleMember.name} · {selectedCircleMember.roleLabel}
              </p>
              <p className="mt-1 text-xs text-[#334155]">
                Riceve segnali ASCOLTAMI: <strong>{selectedCircleMember.canReceiveNodoAlerts ? 'Sì (autorizzato)' : 'No'}</strong> ·
                Stato partecipazione: <strong>Attivo</strong>
              </p>
            </div>
          )}
        </div>

        {/* Private Teams & Revocable Expiring Invites + Gouache Community Image */}
        <div className="space-y-6 lg:col-span-6">
          <IllustratedFrame
            src={ILLUSTRATIONS.linkCircle}
            alt="Illustrazione gouache di una piazza mediterranea al tramonto con anziani, volontari, bambini e un chiosco biblioteca"
            caption="Piazza di quartiere e reti reali: il digitale serve solo per dare appuntamento nella vita vera."
          />

          <div className="rounded-2xl border border-[#047857]/15 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[#047857]">
              Squadre private e inviti a scadenza revocabili
            </h2>
            <p className="mt-1 text-xs text-[#334155]">
              Genera un link, codice o QR con scadenza automatica per invitare un familiare o vicino. Puoi revocarlo in un clic.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!teamName.trim()) return;
                createInviteToken(teamName.trim());
              }}
              className="mt-4 flex flex-wrap gap-2"
            >
              <input
                type="text"
                aria-label="Nome della squadra privata"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="min-h-[40px] flex-1 rounded-lg border border-[#047857]/25 bg-white px-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-[#EFF6FF]"
              >
                <QrCode className="h-4 w-4" aria-hidden="true" />
                <span>Genera invito</span>
              </button>
            </form>

            <ul className="mt-4 space-y-3">
              {invites.map((inv) => (
                <li
                  key={inv.id}
                  className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-3.5 ${
                    inv.revoked ? 'border-[#C2310B]/30 bg-[#EFF6FF] opacity-70' : 'border-[#047857]/15 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <SimpleQrSvg seed={inv.code} />
                    <div className="text-xs">
                      <p className="font-bold text-[#047857]">{inv.teamName}</p>
                      <p className="font-mono-tabular mt-0.5 text-[#0F172A]">
                        Codice: <strong>{inv.code}</strong>
                      </p>
                      <p className="text-[#334155]">
                        {inv.revoked ? 'Invito revocato' : `Valido fino al ${inv.expiresAt}`}
                      </p>
                    </div>
                  </div>

                  {!inv.revoked && (
                    <button
                      type="button"
                      onClick={() => revokeInviteToken(inv.id)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#C2310B] px-3 py-1 text-xs font-semibold text-[#9E2607]"
                    >
                      <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Revoca invito</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= "NON HO NESSUNO DA INVITARE" ================= */}
      <section
        aria-labelledby="no-network-heading"
        className="rounded-2xl border border-[#047857]/18 bg-[#DBEAFE]/45 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/12 pb-4">
          <div className="max-w-2xl space-y-1">
            <h2 id="no-network-heading" className="font-display text-2xl font-bold text-[#047857]">
              Non ho nessuno da invitare — Attivazione di comunità sicura
            </h2>
            <p className="text-sm text-[#0F172A]">
              Se vivi solo o non hai familiari vicini, richiedi il contatto di un referente
              territoriale oppure unisciti alle attività pubbliche organizzate da centri anziani,
              biblioteche, gruppi di cammino e associazioni. <strong>Nessun incontro privato tra sconosciuti.</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              requestTerritorialReferent(activeCitizen.id);
              setCoachFeedback(
                `Richiesta di contatto con referente territoriale registrata per ${activeCitizen.firstName}.`
              );
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#C2310B] px-5 py-2 text-sm font-bold text-white hover:bg-[#9E2607]"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Chiedi referente territoriale</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {territorialOrgs.map((org) => {
            const joined = org.joinedCitizenIds.includes(activeCitizen.id);
            return (
              <article key={org.id} className="flex flex-col justify-between rounded-xl border border-[#047857]/20 bg-white p-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#C2310B]">
                    {org.type} · {org.zone}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#047857]">{org.name}</h3>
                  <p className="text-xs font-bold text-[#0F172A]">{org.activityTitle}</p>
                  <p className="text-xs font-medium text-[#334155]">
                    <Clock className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                    {org.schedule}
                  </p>
                  <p className="text-xs text-[#334155]">Referente: {org.referentName}</p>
                </div>

                <button
                  type="button"
                  disabled={joined}
                  onClick={() => joinTerritorialOrg(org.id, activeCitizen.id)}
                  className={`mt-4 min-h-[38px] w-full rounded-lg px-3 py-1.5 text-xs font-bold ${
                    joined
                      ? 'bg-[#D1FAE5] text-[#047857]'
                      : 'bg-[#047857] text-white hover:bg-[#065F46]'
                  }`}
                >
                  {joined ? 'Iscritto all’attività (Demo)' : 'Partecipa con il gruppo'}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= BANCA DEL TEMPO INTERGENERAZIONALE ================= */}
      <section aria-labelledby="timebank-heading" className="rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/15 pb-4">
          <div>
            <h2 id="timebank-heading" className="font-display text-2xl font-bold text-[#047857]">
              Banca del Tempo intergenerazionale
            </h2>
            <p className="mt-1 text-sm text-[#334155]">
              Scambio di tempo e competenze con crediti simbolici non monetari.
              <strong> Partecipazione sempre aperta a tutti, indipendente dai crediti.</strong>
            </p>
          </div>
          <div className="rounded-xl border border-[#047857]/20 bg-[#EFF6FF] px-4 py-2 text-xs">
            <span className="font-medium text-[#334155]">Scambi confermati: </span>
            <strong className="font-mono-tabular text-base text-[#047857]">
              {confirmedExchanges} ore simboliche
            </strong>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newOfferTitle.trim()) return;
              addTimeBankOffer({
                authorName: activeProfile.actorName,
                authorAge: activeProfile.role === 'citizen' ? activeCitizen.age : 28,
                kind: newOfferKind,
                skillTitle: newOfferTitle.trim(),
                description:
                  newOfferDesc.trim() || 'Incontro reale concordato nel quartiere.',
                durationHours: 1,
                zone: newOfferZone,
              });
              setNewOfferTitle('');
              setNewOfferDesc('');
            }}
            className="space-y-3 rounded-xl border border-[#047857]/20 bg-[#EFF6FF]/55 p-5 lg:col-span-4"
          >
            <h3 className="font-display text-lg font-bold text-[#047857]">
              Pubblica offerta o richiesta
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <select
                aria-label="Tipo annuncio"
                value={newOfferKind}
                onChange={(e) => setNewOfferKind(e.target.value as 'Offerta' | 'Richiesta')}
                className="min-h-[38px] rounded-lg border border-[#047857]/30 bg-white px-2.5 text-xs font-semibold"
              >
                <option value="Offerta">Offro tempo</option>
                <option value="Richiesta">Cerco aiuto</option>
              </select>
              <select
                aria-label="Zona"
                value={newOfferZone}
                onChange={(e) => setNewOfferZone(e.target.value as CityZone)}
                className="min-h-[38px] rounded-lg border border-[#047857]/30 bg-white px-2.5 text-xs font-semibold"
              >
                <option value="Oltrarno">Oltrarno</option>
                <option value="Centro Storico">Centro Storico</option>
                <option value="Quartiere Giardino">Quartiere Giardino</option>
                <option value="Colline Est">Colline Est</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Es. Racconto storie / Accompagno a piedi"
              value={newOfferTitle}
              onChange={(e) => setNewOfferTitle(e.target.value)}
              className="min-h-[40px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Breve descrizione..."
              value={newOfferDesc}
              onChange={(e) => setNewOfferDesc(e.target.value)}
              className="w-full rounded-lg border border-[#047857]/30 bg-white p-2.5 text-sm"
            />
            <button
              type="submit"
              className="min-h-[40px] w-full rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46]"
            >
              Pubblica nella Banca del Tempo
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {timeBank.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#047857]/20 bg-white p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#334155]">
                    <span className="font-bold text-[#C2310B]">
                      {item.kind} · {item.zone}
                    </span>
                    <span className="font-mono-tabular font-semibold">{item.durationHours}h simbolica</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#047857]">
                    {item.skillTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#0F172A]">{item.description}</p>
                  <p className="mt-2 text-xs text-[#334155]">
                    Proposto da: <strong>{item.authorName}</strong> ({item.authorAge} anni)
                  </p>
                </div>

                {item.status === 'Confermato' ? (
                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#047857]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Confermato con {item.confirmedWith}</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => confirmTimeBankExchange(item.id, activeProfile.actorName)}
                    className="mt-3 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#047857] px-3 py-1.5 text-xs font-bold text-[#047857] hover:bg-[#047857] hover:text-white"
                  >
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    <span>Conferma scambio (1 credito)</span>
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
