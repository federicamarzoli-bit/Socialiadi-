import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  LogIn,
  ShieldCheck,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import { PROFILES } from '../data/seedData';
import { useAppState } from '../context/AppStateContext';
import { CircleMember, CityZone, ProximityPact, UserRole } from '../types';

export const LoginView: React.FC = () => {
  const {
    activeProfile,
    activeCitizen,
    citizens,
    switchRole,
    setActiveCitizenId,
    setSection,
    registerSimulatedCitizen,
  } = useAppState();

  const [mode, setMode] = useState<'register' | 'existing'>('register');

  // Form State — Dati personali demo
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('72');
  const [zone, setZone] = useState<CityZone>('Oltrarno');
  const [livingContext, setLivingContext] = useState('Vive in autonomia');
  const [guardianName, setGuardianName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactRelation, setContactRelation] = useState<CircleMember['roleLabel']>('Familiare');
  const [frequency, setFrequency] = useState<ProximityPact['frequency']>('Ogni 2-3 giorni');
  const [preferredMode, setPreferredMode] =
    useState<ProximityPact['preferredMode']>('Visita di prossimità');

  // Consensi GDPR (STRICTLY NO PRE-CHECKED BOXES — Privacy by Default)
  const [voluntaryParticipation, setVoluntaryParticipation] = useState(false);
  const [privacyNoticeRead, setPrivacyNoticeRead] = useState(false);
  const [processingConsent, setProcessingConsent] = useState(false);
  const [researchParticipation, setResearchParticipation] = useState(false);

  // Autorizzazioni granulari per ruoli (all default false)
  const [shareFamily, setShareFamily] = useState(false);
  const [shareCoach, setShareCoach] = useState(false);
  const [shareHealthPro, setShareHealthPro] = useState(false);
  const [shareKinesiologist, setShareKinesiologist] = useState(false);

  const [formError, setFormError] = useState<string | null>(null);

  const parsedAge = Number(age) || 0;
  const isMinor = parsedAge > 0 && parsedAge < 18;

  const citizenAndFamilyRoles = PROFILES.filter((p) => !p.isInstitutional);
  const professionalRoles = PROFILES.filter((p) => p.isInstitutional);

  // Put newly registered custom citizens first, then the core 6 showcase citizens
  const customCitizens = citizens.filter((c) => c.id.startsWith('cit-user-'));
  const defaultShowcaseCitizens = citizens.filter((c) => !c.id.startsWith('cit-user-')).slice(0, 6);
  const displayCitizens = [...customCitizens, ...defaultShowcaseCitizens];

  const handleSelectCitizenLogin = (citizenId: string, role: UserRole = 'citizen') => {
    setActiveCitizenId(citizenId);
    switchRole(role);
    setSection('home');
  };

  const handleSelectRoleLogin = (role: UserRole) => {
    switchRole(role);
  };

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!firstName.trim()) {
      setFormError('Inserisci almeno il tuo nome per iniziare la simulazione.');
      return;
    }
    if (!voluntaryParticipation || !privacyNoticeRead || !processingConsent) {
      setFormError(
        'Per entrare con i tuoi dati, spunta i tre consensi base (partecipazione volontaria, lettura informativa e consenso ASCOLTAMI). Nessuna spunta è preselezionata per legge.'
      );
      return;
    }
    if (isMinor && !guardianName.trim()) {
      setFormError('Per minori di 18 anni è richiesto il nome del genitore o tutore.');
      return;
    }

    registerSimulatedCitizen({
      firstName,
      lastName,
      age: parsedAge || 72,
      zone,
      livingContext,
      guardianName: isMinor ? guardianName : undefined,
      contactName: contactName.trim() || 'Luca Conti',
      contactRelation,
      frequency,
      preferredMode,
      consents: {
        voluntaryParticipation,
        privacyNoticeRead,
        processingConsent,
        researchParticipation,
      },
      shareWith: {
        family: shareFamily,
        coach: shareCoach,
        health_pro: shareHealthPro,
        kinesiologist: shareKinesiologist,
      },
    });
  };

  return (
    <main className="mx-auto max-w-[1160px] space-y-5 px-3 py-4 sm:space-y-8 sm:px-6 sm:py-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:p-6">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <img
            src="/assets/aistudio/Icona_0ff15107.JPG"
            alt="Icona SOCIALIADI 2056"
            className="h-14 w-14 shrink-0 rounded-2xl object-cover shadow-sm sm:h-16 sm:w-16"
          />
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1D4ED8] sm:text-xs">
              Simulazione Reale · Accesso, Dati e Consensi
            </p>
            <h1 className="font-display text-xl font-bold text-[#0F172A] sm:text-3xl">
              Entra in Socialiadi con i tuoi dati
            </h1>
            <p className="text-xs font-medium text-[#334155] sm:text-sm">
              Registrati con scelte reali di privacy oppure cambia profilo per verificare permessi e risposte.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSection('home')}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A]/20 bg-[#F8FAFC] px-4 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-[#EFF6FF] sm:w-auto"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Torna alla prima schermata</span>
        </button>
      </div>

      {/* Mode Switch Tabs */}
      <div
        role="tablist"
        aria-label="Modalità di accesso"
        className="grid w-full grid-cols-2 gap-1.5 rounded-2xl bg-white/15 p-1.5 backdrop-blur-sm sm:inline-flex sm:w-auto sm:gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          onClick={() => setMode('register')}
          className={`inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors sm:px-5 sm:text-sm ${
            mode === 'register'
              ? 'bg-[#FBBF24] text-[#0F172A] shadow-sm'
              : 'text-white hover:bg-white/15'
          }`}
        >
          <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Registrati ora</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'existing'}
          onClick={() => setMode('existing')}
          className={`inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-colors sm:px-5 sm:text-sm ${
            mode === 'existing'
              ? 'bg-white text-[#0F172A] shadow-sm'
              : 'text-white hover:bg-white/15'
          }`}
        >
          <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Profili ({displayCitizens.length + professionalRoles.length})</span>
        </button>
      </div>

      {/* ================= TAB 1: REAL SIMULATION REGISTRATION + CONSENTS ================= */}
      {mode === 'register' && (
        <form onSubmit={handleSubmitRegistration} className="space-y-6">
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border-2 border-[#C2310B] bg-[#FFF1F2] p-4 text-sm font-bold text-[#9E2607]"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Step 1: Dati della persona & Contatto di fiducia */}
            <section className="space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-7 lg:col-span-6">
              <div className="border-b border-[#0F172A]/10 pb-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#047857]">
                  Passo 1 · Chi sei e chi vuoi vicino
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  I tuoi dati essenziali (solo demo locale)
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-first" className="block text-xs font-extrabold text-[#334155]">
                    Nome *
                  </label>
                  <input
                    id="reg-first"
                    type="text"
                    required
                    placeholder="es. Stefano"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#0F172A]"
                  />
                </div>

                <div>
                  <label htmlFor="reg-last" className="block text-xs font-extrabold text-[#334155]">
                    Cognome (mostrata solo l’iniziale)
                  </label>
                  <input
                    id="reg-last"
                    type="text"
                    placeholder="es. Cassara"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#0F172A]"
                  />
                </div>

                <div>
                  <label htmlFor="reg-age" className="block text-xs font-extrabold text-[#334155]">
                    Età *
                  </label>
                  <input
                    id="reg-age"
                    type="number"
                    min={5}
                    max={110}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm font-semibold text-[#0F172A]"
                  />
                </div>

                <div>
                  <label htmlFor="reg-zone" className="block text-xs font-extrabold text-[#334155]">
                    Quartiere / Zona
                  </label>
                  <select
                    id="reg-zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value as CityZone)}
                    className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm font-bold text-[#0F172A]"
                  >
                    <option value="Oltrarno">Oltrarno</option>
                    <option value="Centro Storico">Centro Storico</option>
                    <option value="Colline Est">Colline Est</option>
                    <option value="Quartiere Giardino">Quartiere Giardino</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-living" className="block text-xs font-extrabold text-[#334155]">
                  Situazione abitativa
                </label>
                <select
                  id="reg-living"
                  value={livingContext}
                  onChange={(e) => setLivingContext(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] px-3 text-sm font-bold text-[#0F172A]"
                >
                  <option value="Vive in autonomia">Vive in autonomia / da solo</option>
                  <option value="Vive con familiari">Vive con familiari</option>
                  <option value="Supporto saltuario di vicini o caregiver">
                    Supporto saltuario di vicini o caregiver
                  </option>
                </select>
              </div>

              {isMinor && (
                <div className="rounded-2xl border-2 border-[#1D4ED8]/30 bg-[#EFF6FF] p-4">
                  <label htmlFor="reg-guard" className="block text-xs font-extrabold text-[#1D4ED8]">
                    Tutela minore (&lt;18 anni): Nome genitore o tutore *
                  </label>
                  <input
                    id="reg-guard"
                    type="text"
                    placeholder="es. Giulia Conti (Madre)"
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    className="mt-1 min-h-[42px] w-full rounded-xl border-2 border-[#1D4ED8]/30 bg-white px-3 text-sm font-semibold"
                  />
                </div>
              )}

              <div className="space-y-3 rounded-2xl border-2 border-[#047857]/25 bg-[#ECFDF5] p-4">
                <p className="text-xs font-extrabold text-[#047857]">
                  Persona di fiducia da collegare in ASCOLTAMI:
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    aria-label="Nome persona di fiducia"
                    placeholder="Nome (es. Marco o Elena)"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="min-h-[42px] rounded-xl border-2 border-[#047857]/30 bg-white px-3 text-sm font-semibold"
                  />
                  <select
                    aria-label="Relazione"
                    value={contactRelation}
                    onChange={(e) => setContactRelation(e.target.value as CircleMember['roleLabel'])}
                    className="min-h-[42px] rounded-xl border-2 border-[#047857]/30 bg-white px-3 text-sm font-bold"
                  >
                    <option value="Familiare">Familiare</option>
                    <option value="Vicino">Vicino di casa</option>
                    <option value="Giovane">Giovane / Nipote</option>
                    <option value="Volontario">Volontario</option>
                    <option value="Caregiver">Caregiver</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <select
                    aria-label="Ritmo preferito"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as ProximityPact['frequency'])}
                    className="min-h-[40px] rounded-xl border border-[#047857]/30 bg-white px-3 text-xs font-bold"
                  >
                    <option value="Quotidiano">Ci sentiamo ogni giorno</option>
                    <option value="Ogni 2-3 giorni">Ogni 2-3 giorni</option>
                    <option value="Settimanale">Una volta a settimana</option>
                  </select>
                  <select
                    aria-label="Modo preferito"
                    value={preferredMode}
                    onChange={(e) =>
                      setPreferredMode(e.target.value as ProximityPact['preferredMode'])
                    }
                    className="min-h-[40px] rounded-xl border border-[#047857]/30 bg-white px-3 text-xs font-bold"
                  >
                    <option value="Visita di prossimità">Visita dal vivo</option>
                    <option value="Chiamata vocale">Telefonata</option>
                    <option value="Passeggiata insieme">Passeggiata insieme</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Step 2: Consensi GDPR & Autorizzazioni Granulari (Zero preselezioni) */}
            <section className="flex flex-col justify-between space-y-5 rounded-3xl bg-white p-6 shadow-sm sm:p-7 lg:col-span-6">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#0F172A]/10 pb-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8]">
                      Passo 2 · Consensi e Chi può vederti
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                      Scegli liberamente i tuoi consensi
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-extrabold text-[#1D4ED8]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zero preselezioni</span>
                  </span>
                </div>

                {/* Mandatory & Optional Consents */}
                <div className="space-y-2.5">
                  <p className="text-xs font-extrabold text-[#334155]">
                    Consensi Privacy (modificabili in qualsiasi momento nel Trust Center):
                  </p>

                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={voluntaryParticipation}
                      onChange={(e) => setVoluntaryParticipation(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#047857]"
                    />
                    <span>
                      <strong>Partecipazione volontaria (richiesto):</strong> accedo a Socialiadi
                      liberamente, sapendo che ASCOLTAMI non è un dispositivo medico né sostituisce il 112.
                    </span>
                  </label>

                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={privacyNoticeRead}
                      onChange={(e) => setPrivacyNoticeRead(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#047857]"
                    />
                    <span>
                      <strong>Informativa chiara letta (richiesto):</strong> i dati inseriti restano in
                      questa simulazione locale e ogni accesso altrui è negato di default.
                    </span>
                  </label>

                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] p-3 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8]">
                    <input
                      type="checkbox"
                      checked={processingConsent}
                      onChange={(e) => setProcessingConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#047857]"
                    />
                    <span>
                      <strong>Attivazione ASCOLTAMI e Attività (richiesto):</strong> autorizzo l’uso
                      dei miei dati organizzativi per segnalare il mio colore e organizzare incontri reali.
                    </span>
                  </label>

                  <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border-2 border-dashed border-[#1D4ED8]/35 bg-[#EFF6FF] p-3 text-xs font-semibold text-[#0F172A]">
                    <input
                      type="checkbox"
                      checked={researchParticipation}
                      onChange={(e) => setResearchParticipation(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#1D4ED8]"
                    />
                    <span>
                      <strong>(Facoltativo) Ricerca e Valutazione Aggregata:</strong> autorizzo l’uso
                      anonimizzato e aggregato dei dati nel Research Observatory.
                    </span>
                  </label>
                </div>

                {/* Granular Role Authorizations */}
                <div className="space-y-2.5 border-t border-[#0F172A]/10 pt-4">
                  <p className="text-xs font-extrabold text-[#334155]">
                    Chi autorizzi a vedere il tuo stato? (se non spunti, resta bloccato):
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <label className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#CBD5E1] bg-white p-2.5 text-xs font-bold text-[#0F172A]">
                      <input
                        type="checkbox"
                        checked={shareFamily}
                        onChange={(e) => setShareFamily(e.target.checked)}
                        className="h-4 w-4 accent-[#1D4ED8]"
                      />
                      <span>Familiare / Vicino (no dati salute)</span>
                    </label>

                    <label className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#CBD5E1] bg-white p-2.5 text-xs font-bold text-[#0F172A]">
                      <input
                        type="checkbox"
                        checked={shareCoach}
                        onChange={(e) => setShareCoach(e.target.checked)}
                        className="h-4 w-4 accent-[#1D4ED8]"
                      />
                      <span>Community Coach (Elena)</span>
                    </label>

                    <label className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#CBD5E1] bg-white p-2.5 text-xs font-bold text-[#0F172A]">
                      <input
                        type="checkbox"
                        checked={shareHealthPro}
                        onChange={(e) => setShareHealthPro(e.target.checked)}
                        className="h-4 w-4 accent-[#C2310B]"
                      />
                      <span>Medico (Dr. Marco Bellini)</span>
                    </label>

                    <label className="flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl border-2 border-[#CBD5E1] bg-white p-2.5 text-xs font-bold text-[#0F172A]">
                      <input
                        type="checkbox"
                        checked={shareKinesiologist}
                        onChange={(e) => setShareKinesiologist(e.target.checked)}
                        className="h-4 w-4 accent-[#047857]"
                      />
                      <span>Chinesiologa AMPA (Chiara)</span>
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#047857] px-6 py-3 text-base font-extrabold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#065F46]"
              >
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                <span>Salva dati, registra consensi ed entra in Socialiadi →</span>
              </button>
            </section>
          </div>
        </form>
      )}

      {/* ================= TAB 2: EXISTING PROFILES & ROLE SWITCHER ================= */}
      {mode === 'existing' && (
        <div className="space-y-8">
          {/* 1. Cittadini (inclusi i nuovi registrati!) e Familiari */}
          <section aria-labelledby="login-citizen-heading" className="space-y-4">
            <div className="flex items-center gap-2 text-[#6EE7B7]">
              <User className="h-5 w-5" aria-hidden="true" />
              <h2 id="login-citizen-heading" className="font-display text-2xl font-bold text-white">
                Accedi come Cittadino o Familiare
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {displayCitizens.map((c) => {
                const isActive = !activeProfile.isInstitutional && activeCitizen.id === c.id;
                const isCustom = c.id.startsWith('cit-user-');
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCitizenLogin(c.id, 'citizen')}
                    className={`flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all hover:-translate-y-0.5 ${
                      isActive
                        ? 'border-[#047857] bg-[#ECFDF5] shadow-sm'
                        : 'border-[#0F172A]/15 bg-white hover:border-[#047857]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#1D4ED8]">{c.zone}</span>
                        <div className="flex items-center gap-2">
                          {isCustom && (
                            <span className="rounded bg-[#FBBF24] px-2 py-0.5 text-[10px] font-extrabold text-[#0F172A]">
                              Registrato ora
                            </span>
                          )}
                          {isActive && (
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#047857]">
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              <span>Attivo</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">
                        {c.firstName} {c.lastNameInitial} ({c.age} anni)
                      </h3>
                      <p className="text-xs font-medium text-[#334155]">{c.livingContext}</p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#047857]">
                      <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Entra nella sua schermata →</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {citizenAndFamilyRoles.map((p) => (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => switchRole(p.role)}
                  className={`min-h-[40px] rounded-xl border-2 px-4 py-2 text-xs font-extrabold ${
                    activeProfile.role === p.role
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-[#1D4ED8]/30 bg-[#EFF6FF] text-[#1D4ED8] hover:bg-[#DBEAFE]'
                  }`}
                >
                  {p.label} — {p.actorName}
                </button>
              ))}
            </div>
          </section>

          {/* 2. Operatori, Professionisti & Istituzioni */}
          <section aria-labelledby="login-pro-heading" className="space-y-4">
            <div className="flex items-center gap-2 text-[#93C5FD]">
              <Users className="h-5 w-5" aria-hidden="true" />
              <h2 id="login-pro-heading" className="font-display text-2xl font-bold text-white">
                Accedi come Operatore, Medico o Istituzione
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {professionalRoles.map((p) => {
                const isActive = activeProfile.role === p.role;
                return (
                  <button
                    key={p.role}
                    type="button"
                    onClick={() => handleSelectRoleLogin(p.role)}
                    className={`flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all hover:-translate-y-0.5 ${
                      isActive
                        ? 'border-[#1D4ED8] bg-[#EFF6FF] shadow-sm'
                        : 'border-[#0F172A]/15 bg-white hover:border-[#1D4ED8]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-extrabold">
                        <span className="text-[#C2310B]">
                          {p.aggregatedOnly ? 'Solo aggregati' : 'Accesso autorizzato'}
                        </span>
                        {isActive && (
                          <CheckCircle2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0F172A]">{p.label}</h3>
                      <p className="text-xs font-bold text-[#1D4ED8]">{p.actorName}</p>
                      <p className="text-xs font-medium text-[#334155]">{p.actorSubtitle}</p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8]">
                      <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Accedi alla dashboard →</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      <div className="flex items-center gap-3 rounded-2xl border-2 border-[#0F172A]/10 bg-white p-4 text-xs font-semibold text-[#334155]">
        <ShieldCheck className="h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
        <span>
          <strong>Privacy by Default:</strong> ogni dato inserito resta salvato localmente nel tuo
          browser per questa simulazione. Puoi verificare o revocare in tempo reale i tuoi consensi
          nel Trust Center.
        </span>
      </div>
    </main>
  );
};
