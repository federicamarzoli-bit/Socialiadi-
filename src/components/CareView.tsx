import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileText,
  HeartHandshake,
  PhoneCall,
  Printer,
  Shield,
  Sun,
  Users,
  Volume2,
} from 'lucide-react';
import { ILLUSTRATIONS } from '../constants/assets';
import { useAppState } from '../context/AppStateContext';
import { DataCategory, ProximityPact } from '../types';
import { IllustratedFrame } from './IllustratedFrame';

const CATEGORY_LABELS: Record<DataCategory, string> = {
  contatto_organizzativo: 'Stato organizzativo dei contatti',
  diario_attivita: 'Diario delle attività condivise',
  movimento_benessere: 'Riepilogo movimento e benessere',
  richieste_supporto: 'Richieste esplicite di supporto',
  raccordo_sociosanitario: 'Raccordo sociosanitario autorizzato',
};

export const CareView: React.FC = () => {
  const {
    activeCitizen,
    activeProfile,
    pacts,
    diary,
    triggerNodoSignal,
    updatePact,
    speakText,
    setSection,
  } = useAppState();

  const [faroMode, setFaroMode] = useState<'paper' | 'future_device'>('paper');
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [editingPact, setEditingPact] = useState(false);

  const currentPact: ProximityPact = pacts[activeCitizen.id] || {
    citizenId: activeCitizen.id,
    active: true,
    frequency: 'Ogni 2-3 giorni',
    preferredMode: 'Visita di prossimità',
    coordinatorName: activeCitizen.networkCoordinatorName,
    contacts: [
      {
        id: 'pc-def',
        name: activeCitizen.networkCoordinatorName,
        relation: 'Referente di rete',
        preferredChannel: 'Telefono',
        authorized: true,
      },
    ],
    sharedCategories: ['contatto_organizzativo', 'diario_attivita'],
    updatedAt: '02/12/2026',
  };

  const [draftPact, setDraftPact] = useState<ProximityPact>(currentPact);
  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');

  const citizenDiary = diary.filter((d) => d.citizenId === activeCitizen.id);

  const stateBadge = {
    green: {
      label: 'Verde · Contatto programmato',
      bg: 'bg-[#D1FAE5] text-[#0F172A] border-[#047857]',
      icon: CheckCircle2,
    },
    yellow: {
      label: 'Giallo · Ricontatto da organizzare',
      bg: 'bg-[#FEF3C7] text-[#0F172A] border-[#F59E0B]',
      icon: Clock,
    },
    red: {
      label: 'Rosso · Richiesta esplicita di contatto',
      bg: 'bg-[#FFEDD5] text-[#9E2607] border-[#C2310B]',
      icon: AlertCircle,
    },
  }[activeCitizen.orgState];

  const StateIcon = stateBadge.icon;

  const handleFaroPress = (signal: 'bene' | 'compagnia' | 'contatto', spoken: string) => {
    triggerNodoSignal(activeCitizen.id, signal);
    setLastFeedback(spoken);
    speakText(spoken);
    if (signal === 'bene') setSection('state_green');
    else if (signal === 'compagnia') setSection('state_yellow');
    else setSection('state_red');
  };

  const handleSavePact = (e: React.FormEvent) => {
    e.preventDefault();
    updatePact(activeCitizen.id, draftPact);
    setEditingPact(false);
    setLastFeedback('Impostazioni ASCOLTAMI aggiornate.');
  };

  const handleRevokePact = () => {
    const revoked: ProximityPact = { ...currentPact, active: false };
    updatePact(activeCitizen.id, revoked);
    setDraftPact(revoked);
    setLastFeedback('ASCOLTAMI sospeso. Puoi riattivarlo in qualsiasi momento.');
  };

  if (activeProfile.aggregatedOnly) {
    return (
      <main className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6">
        <div className="rounded-2xl border-2 border-[#C2310B] bg-white p-8">
          <h1 className="font-display text-2xl font-bold text-[#047857]">
            Accesso individuale CARE bloccato per {activeProfile.label}
          </h1>
          <p className="mt-3 text-base text-[#0F172A]">
            Per scelta GDPR, finanziatori, amministratori e ricercatori consultano solo dati
            aggregati e non le schede CARE individuali.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1280px] space-y-6 px-3 py-4 sm:space-y-10 sm:px-6 sm:py-8">
      {/* Header Section */}
      <div className="no-print flex flex-wrap items-start justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:gap-6 sm:p-7">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold text-[#C2310B]">Pilastro 01 · CARE — Prendersi cura</p>
          <h1 className="font-display text-2xl font-bold text-[#047857] sm:text-4xl">
            ASCOLTAMI — {activeCitizen.firstName} {activeCitizen.lastNameInitial}
          </h1>
          <p className="text-base text-[#334155]">
            Un gesto semplice per restare vicini, senza telecamere, diagnosi o sorveglianza.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-bold ${stateBadge.bg}`}>
          <StateIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{stateBadge.label}</span>
        </div>
      </div>

      {lastFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="no-print flex items-center justify-between gap-4 rounded-xl border-2 border-[#047857] bg-[#D1FAE5] px-5 py-3.5 text-sm font-bold text-[#0F172A]"
        >
          <span>{lastFeedback}</span>
          <button
            type="button"
            onClick={() => setLastFeedback(null)}
            className="text-xs underline"
          >
            Chiudi
          </button>
        </div>
      )}

      {/* FARO Interactive + Printable A4 vs Future Device */}
      <section aria-labelledby="faro-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="no-print flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2310B]">
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span>Segnale gentile di prossimità</span>
              </div>
              <h2 id="faro-heading" className="mt-1 font-display text-2xl font-bold text-[#047857]">
                ASCOLTAMI — Fai sapere come stai in un tocco
              </h2>
              <p className="mt-1 text-sm text-[#334155]">
                Scegli uno dei tre tasti: chi hai autorizzato riceve subito il tuo segnale.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  'ASCOLTAMI, il tuo segnale gentile. Scegli tra tre pulsanti: Sto bene ci sentiamo presto, Vorrei compagnia, oppure Vorrei essere contattato. Per emergenze chiama sempre il 112.'
                )
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#047857]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#047857]"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Leggi</span>
            </button>
          </div>

          {/* 3 High-Contrast Vibrant Buttons */}
          <div className="no-print grid grid-cols-1 gap-4">
            <button
              type="button"
              onClick={() =>
                handleFaroPress(
                  'bene',
                  'Segnale ASCOLTAMI inviato: Sto bene, ci sentiamo presto.'
                )
              }
              className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl bg-[#047857] px-6 py-4 text-left text-lg font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#065F46]"
            >
              <span className="flex items-center gap-3">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-[#D1FAE5]" aria-hidden="true" />
                <span>Sto bene, ci sentiamo presto</span>
              </span>
              <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold">Stato Verde</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleFaroPress(
                  'compagnia',
                  'Segnale ASCOLTAMI inviato: Vorrei compagnia. Il referente autorizzato riceve l’avviso.'
                )
              }
              className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border-2 border-[#D97706] bg-[#FBBF24] px-6 py-4 text-left text-lg font-extrabold text-[#0F172A] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#F59E0B]"
            >
              <span className="flex items-center gap-3">
                <Users className="h-7 w-7 shrink-0 text-[#0F172A]" aria-hidden="true" />
                <span>Vorrei compagnia</span>
              </span>
              <span className="rounded-lg bg-[#0F172A]/10 px-2.5 py-1 text-xs font-bold text-[#0F172A]">Stato Giallo</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleFaroPress(
                  'contatto',
                  'Richiesta esplicita di contatto inviata tramite ASCOLTAMI alla rete autorizzata.'
                )
              }
              className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl bg-[#C2310B] px-6 py-4 text-left text-lg font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#9E2607]"
            >
              <span className="flex items-center gap-3">
                <PhoneCall className="h-7 w-7 shrink-0 text-[#FFEDD5]" aria-hidden="true" />
                <span>Vorrei essere contattato</span>
              </span>
              <span className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-bold">Stato Rosso</span>
            </button>
          </div>

          <div className="rounded-xl border border-[#C2310B]/35 bg-[#EFF6FF] p-4 text-sm text-[#0F172A]">
            <strong>Nota chiara:</strong> ASCOLTAMI <strong>non è un dispositivo medico, di sorveglianza o di telesoccorso</strong>.
            I colori mostrano solo lo stato organizzativo dei contatti. In caso di emergenza chiamare il <strong>112</strong>.
          </div>

          {/* Toggle: Printable A4 Paper Card vs Future Domestic Hardware Simulation */}
          <div className="space-y-4 border-t border-[#047857]/15 pt-5">
            <div className="no-print flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <div role="tablist" aria-label="Modalità ASCOLTAMI" className="grid grid-cols-2 gap-1 rounded-xl bg-[#EFF6FF] p-1 sm:inline-flex">
                <button
                  type="button"
                  role="tab"
                  aria-selected={faroMode === 'paper'}
                  onClick={() => setFaroMode('paper')}
                  className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    faroMode === 'paper' ? 'bg-[#047857] text-white' : 'text-[#334155]'
                  }`}
                >
                  Carta A4
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={faroMode === 'future_device'}
                  onClick={() => setFaroMode('future_device')}
                  className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    faroMode === 'future_device' ? 'bg-[#047857] text-white' : 'text-[#334155]'
                  }`}
                >
                  Oggetto futuro
                </button>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2 text-xs font-bold text-white hover:bg-[#065F46] sm:w-auto"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Stampa scheda A4</span>
              </button>
            </div>

            {faroMode === 'paper' ? (
              <div className="print-sheet rounded-xl border-2 border-dashed border-[#047857]/50 bg-white p-6">
                <div className="flex items-start justify-between border-b border-[#047857]/15 pb-3">
                  <div>
                    <p className="text-xs font-bold text-[#C2310B]">SCHEDA CARTACEA A4 — UTILIZZABILE SENZA SMARTPHONE</p>
                    <h3 className="font-display text-xl font-bold text-[#047857]">
                      Il mio ASCOLTAMI — {activeCitizen.firstName} {activeCitizen.lastNameInitial}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-[#334155]">Emergenze: 112</span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="font-bold text-[#047857]">La mia rete autorizzata:</p>
                    <ul className="mt-1 space-y-1 text-[#0F172A]">
                      {currentPact.contacts
                        .filter((c) => c.authorized)
                        .map((c) => (
                          <li key={c.id}>
                            • {c.name} ({c.relation}) — {c.preferredChannel}
                          </li>
                        ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-[#047857]">Referente e ritmo:</p>
                    <p className="mt-1 text-[#0F172A]">
                      {currentPact.coordinatorName}
                      <br />
                      {currentPact.frequency} · {currentPact.preferredMode}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[#047857]/15 pt-3 text-center text-xs font-bold sm:grid-cols-3">
                  <div className="rounded border border-[#047857]/40 bg-white p-2 text-[#047857]">
                    [ ] Sto bene, ci sentiamo presto
                  </div>
                  <div className="rounded border border-[#F59E0B] bg-white p-2 text-[#0F172A]">
                    [ ] Vorrei compagnia oggi
                  </div>
                  <div className="rounded border border-[#C2310B] bg-white p-2 text-[#9E2607]">
                    [ ] Vorrei essere contattato
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-print rounded-xl border border-[#047857]/25 bg-[#EFF6FF] p-5 text-sm text-[#0F172A]">
                <p className="text-xs font-bold text-[#C2310B]">
                  CONCEPT FUTURO — OGGETTO TATTO-VISIVO SENZA SCHERMO
                </p>
                <p className="mt-1">
                  Piccola lampada-tessera in legno e ceramica con tre tasti fisici, senza microfoni né
                  telecamere. La versione cartacea A4 è invece utilizzabile già oggi senza elettronica.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Gouache Illustration + Care Diary */}
        <div className="no-print space-y-6 lg:col-span-5">
          <IllustratedFrame
            src={ILLUSTRATIONS.careNodo}
            alt="Illustrazione gouache di un tavolo mediterraneo con tessera tattile ASCOLTAMI in legno e ceramica accanto a una tazza e un rametto d’ulivo"
            caption="ASCOLTAMI unisce la semplicità della carta alla continuità con chi ti vuole bene."
          />

          <div className="rounded-2xl border border-[#047857]/20 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-[#047857]">
              Diario dei contatti e attività
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-3 border-b border-[#047857]/12 pb-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#334155]">Ultimo contatto</p>
                <p className="font-bold text-[#0F172A]">{activeCitizen.lastContactDate}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#334155]">Prossimo incontro</p>
                <p className="font-bold text-[#0F172A]">{activeCitizen.nextMeetingDate}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs font-semibold text-[#334155]">Ultima attività insieme</p>
                <p className="font-bold text-[#0F172A]">{activeCitizen.lastActivityTitle}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-3" aria-label="Voci recenti del diario">
              {citizenDiary.length === 0 ? (
                <li className="text-sm text-[#334155]">Nessun aggiornamento registrato oggi.</li>
              ) : (
                citizenDiary.slice(0, 5).map((item) => (
                  <li key={item.id} className="border-b border-[#047857]/10 pb-3 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#047857]">{item.timestamp}</span>
                      <span className="font-semibold text-[#334155]">
                        {item.stateAfter === 'green'
                          ? 'Stato Verde'
                          : item.stateAfter === 'yellow'
                          ? 'Stato Giallo'
                          : 'Stato Rosso'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-[#0F172A]">{item.title}</p>
                    <p className="text-xs text-[#334155]">{item.detail}</p>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* Patto di Prossimità Volontario, Modificabile e Revocabile */}
      <section aria-labelledby="pact-heading" className="no-print rounded-2xl border border-[#047857]/20 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#047857]/15 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#047857]">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>Volontario, modificabile e revocabile</span>
            </div>
            <h2 id="pact-heading" className="font-display text-2xl font-bold text-[#047857]">
              ASCOLTAMI di {activeCitizen.firstName} — Rete e contatti
            </h2>
            <p className="text-sm text-[#334155]">
              Stato: <strong>{currentPact.active ? 'Attivo' : 'Sospeso / Revocato'}</strong> · Aggiornato: {currentPact.updatedAt}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setDraftPact(currentPact);
                setEditingPact(!editingPact);
              }}
              className="min-h-[40px] rounded-lg border border-[#047857]/30 bg-[#EFF6FF] px-4 py-2 text-xs font-bold text-[#047857]"
            >
              {editingPact ? 'Annulla' : 'Modifica ASCOLTAMI'}
            </button>

            {currentPact.active ? (
              <button
                type="button"
                onClick={handleRevokePact}
                className="min-h-[40px] rounded-lg border border-[#C2310B] bg-white px-4 py-2 text-xs font-bold text-[#C2310B] hover:bg-[#FFEDD5]"
              >
                Sospendi ASCOLTAMI
              </button>
            ) : (
              <button
                type="button"
                onClick={() => updatePact(activeCitizen.id, { ...currentPact, active: true })}
                className="min-h-[40px] rounded-lg bg-[#047857] px-4 py-2 text-xs font-bold text-white"
              >
                Riattiva ASCOLTAMI
              </button>
            )}

            <button
              type="button"
              onClick={() => setSection('trust_center')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#DBEAFE] px-4 py-2 text-xs font-bold text-[#047857]"
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
              <span>Permessi Trust Center</span>
            </button>
          </div>
        </div>

        {!editingPact ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold text-[#047857]">Chi può contattarmi</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {currentPact.contacts.map((c) => (
                  <li key={c.id} className="flex items-center justify-between border-b border-[#047857]/10 pb-2">
                    <span>
                      <strong>{c.name}</strong> · {c.relation}
                    </span>
                    <span className="text-xs font-medium text-[#334155]">{c.preferredChannel}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#047857]">Come e ogni quanto</h3>
              <dl className="mt-2 space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#334155]">Frequenza</dt>
                  <dd className="font-bold text-[#0F172A]">{currentPact.frequency}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#334155]">Modalità preferita</dt>
                  <dd className="font-bold text-[#0F172A]">{currentPact.preferredMode}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#334155]">Referente</dt>
                  <dd className="font-bold text-[#0F172A]">{currentPact.coordinatorName}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#047857]">Informazioni condivise</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#0F172A]">
                {currentPact.sharedCategories.map((cat) => (
                  <li key={cat} className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    <span>{CATEGORY_LABELS[cat]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSavePact} className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label htmlFor="pact-freq" className="block text-xs font-bold text-[#047857]">
                  Frequenza dei contatti
                </label>
                <select
                  id="pact-freq"
                  value={draftPact.frequency}
                  onChange={(e) =>
                    setDraftPact({
                      ...draftPact,
                      frequency: e.target.value as ProximityPact['frequency'],
                    })
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                >
                  <option value="Quotidiano">Quotidiano</option>
                  <option value="Ogni 2-3 giorni">Ogni 2-3 giorni</option>
                  <option value="Settimanale">Settimanale</option>
                </select>
              </div>

              <div>
                <label htmlFor="pact-mode" className="block text-xs font-bold text-[#047857]">
                  Modalità preferita
                </label>
                <select
                  id="pact-mode"
                  value={draftPact.preferredMode}
                  onChange={(e) =>
                    setDraftPact({
                      ...draftPact,
                      preferredMode: e.target.value as ProximityPact['preferredMode'],
                    })
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                >
                  <option value="Visita di prossimità">Visita di prossimità</option>
                  <option value="Chiamata vocale">Chiamata vocale</option>
                  <option value="Passeggiata insieme">Passeggiata insieme</option>
                </select>
              </div>

              <div>
                <label htmlFor="pact-coord" className="block text-xs font-bold text-[#047857]">
                  Referente della rete
                </label>
                <input
                  id="pact-coord"
                  type="text"
                  value={draftPact.coordinatorName}
                  onChange={(e) => setDraftPact({ ...draftPact, coordinatorName: e.target.value })}
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#047857]">Categorie condivisibili</p>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(CATEGORY_LABELS) as DataCategory[]).map((cat) => {
                  const checked = draftPact.sharedCategories.includes(cat);
                  return (
                    <label
                      key={cat}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#047857]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {
                          const next = checked
                            ? draftPact.sharedCategories.filter((c) => c !== cat)
                            : [...draftPact.sharedCategories, cat];
                          setDraftPact({ ...draftPact, sharedCategories: next });
                        }}
                      />
                      <span>{CATEGORY_LABELS[cat]}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#047857]/12 pt-4 sm:flex-row sm:flex-wrap sm:items-end">
              <div className="w-full sm:w-auto">
                <label htmlFor="new-contact-name" className="block text-xs font-bold text-[#047857]">
                  Aggiungi persona autorizzata
                </label>
                <input
                  id="new-contact-name"
                  type="text"
                  placeholder="Nome"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm sm:w-auto"
                />
              </div>
              <div className="w-full sm:w-auto">
                <label htmlFor="new-contact-rel" className="block text-xs font-bold text-[#047857]">
                  Relazione
                </label>
                <input
                  id="new-contact-rel"
                  type="text"
                  placeholder="es. Vicino / Amico"
                  value={newContactRelation}
                  onChange={(e) => setNewContactRelation(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-lg border border-[#047857]/30 bg-white px-3 text-sm sm:w-auto"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newContactName.trim()) return;
                  setDraftPact({
                    ...draftPact,
                    contacts: [
                      ...draftPact.contacts,
                      {
                        id: `pc-${Date.now()}`,
                        name: newContactName.trim(),
                        relation: newContactRelation.trim() || 'Rete locale',
                        preferredChannel: 'Telefono',
                        authorized: true,
                      },
                    ],
                  });
                  setNewContactName('');
                  setNewContactRelation('');
                }}
                className="min-h-[44px] w-full rounded-lg border border-[#047857] bg-white px-4 py-2 text-xs font-bold text-[#047857] sm:w-auto"
              >
                Aggiungi
              </button>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#047857] px-6 py-2 text-sm font-bold text-white"
              >
                Salva ASCOLTAMI
              </button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
};
