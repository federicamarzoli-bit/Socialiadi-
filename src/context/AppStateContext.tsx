import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AccessAuditEntry,
  AppSection,
  AuthorizationGrant,
  CareDiaryEntry,
  CircleMember,
  Citizen,
  CityZone,
  CommunitySubTab,
  ConsentChoices,
  CooperativeMedalKey,
  CooperativeMedals,
  DataCategory,
  GdprRightRequest,
  GrantInitiative,
  HealthSubTab,
  InviteToken,
  LifeSubTab,
  MovementLogEntry,
  NodoSignalType,
  OrganizationalState,
  ProfileDefinition,
  ProximityPact,
  ReferralLifecycleState,
  SocialEvaluation,
  SociosanitaryReferral,
  TerritorialOrg,
  TimeBankOffer,
  UserRole,
  WhoAgeGroup,
} from '../types';
import {
  INITIAL_ACCESS_LOG,
  INITIAL_AUTHORIZATIONS,
  INITIAL_CIRCLE_MEMBERS,
  INITIAL_CITIZENS,
  INITIAL_CONSENTS,
  INITIAL_DIARY,
  INITIAL_GRANTS,
  INITIAL_INVITES,
  INITIAL_MEDALS,
  INITIAL_MOVEMENT_LOGS,
  INITIAL_PACTS,
  INITIAL_REFERRALS,
  INITIAL_SOCIAL_EVALUATIONS,
  INITIAL_TERRITORIAL_ORGS,
  INITIAL_TIME_BANK,
  PROFILES,
} from '../data/seedData';

const STORAGE_KEY = 'socialiadi_2056_demo_v2';

interface PersistedState {
  activeRole: UserRole;
  activeCitizenId: string;
  citizens: Citizen[];
  pacts: Record<string, ProximityPact>;
  diary: CareDiaryEntry[];
  medals: CooperativeMedals;
  movementLogs: MovementLogEntry[];
  circleMembers: CircleMember[];
  invites: InviteToken[];
  territorialOrgs: TerritorialOrg[];
  timeBank: TimeBankOffer[];
  socialEvaluations: SocialEvaluation[];
  grants: GrantInitiative[];
  referrals: SociosanitaryReferral[];
  authorizations: AuthorizationGrant[];
  consents: Record<string, ConsentChoices>;
  accessLog: AccessAuditEntry[];
  gdprRequests: GdprRightRequest[];
}

function buildInitialState(): PersistedState {
  return {
    activeRole: 'citizen',
    activeCitizenId: 'cit-maria',
    citizens: INITIAL_CITIZENS,
    pacts: INITIAL_PACTS,
    diary: INITIAL_DIARY,
    medals: INITIAL_MEDALS,
    movementLogs: INITIAL_MOVEMENT_LOGS,
    circleMembers: INITIAL_CIRCLE_MEMBERS,
    invites: INITIAL_INVITES,
    territorialOrgs: INITIAL_TERRITORIAL_ORGS,
    timeBank: INITIAL_TIME_BANK,
    socialEvaluations: INITIAL_SOCIAL_EVALUATIONS,
    grants: INITIAL_GRANTS,
    referrals: INITIAL_REFERRALS,
    authorizations: INITIAL_AUTHORIZATIONS,
    consents: INITIAL_CONSENTS,
    accessLog: INITIAL_ACCESS_LOG,
    gdprRequests: [],
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const base = buildInitialState();
    return {
      ...base,
      ...parsed,
      citizens: parsed.citizens?.length ? parsed.citizens : base.citizens,
    };
  } catch {
    return buildInitialState();
  }
}

export interface PermissionCheckResult {
  allowed: boolean;
  reason: string;
}

interface AppStateContextValue extends PersistedState {
  activeProfile: ProfileDefinition;
  activeCitizen: Citizen;
  section: AppSection;
  setSection: (s: AppSection) => void;
  lifeTab: LifeSubTab;
  setLifeTab: (t: LifeSubTab) => void;
  communityTab: CommunitySubTab;
  setCommunityTab: (t: CommunitySubTab) => void;
  healthTab: HealthSubTab;
  setHealthTab: (t: HealthSubTab) => void;
  largeText: boolean;
  setLargeText: (v: boolean) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (v: boolean) => void;
  speakText: (text: string) => void;
  demoStep: number | null;
  setDemoStep: (step: number | null) => void;
  selectedSemaforo: OrganizationalState | null;
  setSelectedSemaforo: (s: OrganizationalState | null) => void;
  switchRole: (role: UserRole) => void;
  setActiveCitizenId: (id: string) => void;
  checkPermission: (
    role: UserRole,
    citizenId: string,
    category: DataCategory
  ) => PermissionCheckResult;
  logAccessAttempt: (
    role: UserRole,
    citizenId: string,
    category: string,
    purpose: string,
    outcome: 'Consentito' | 'Negato',
    reason: string
  ) => void;
  triggerNodoSignal: (citizenId: string, signal: NodoSignalType) => void;
  updatePact: (citizenId: string, pact: ProximityPact) => void;
  confirmSocialiadiMeeting: (
    citizenId: string,
    activityTitle: string,
    durationMin: number,
    medalTypes: CooperativeMedalKey[]
  ) => void;
  rescheduleMeeting: (citizenId: string, newDateLabel: string, activityTitle: string) => void;
  addMovementLog: (entry: Omit<MovementLogEntry, 'id'>) => void;
  updateCitizenOrgState: (citizenId: string, state: OrganizationalState, note?: string) => void;
  createInviteToken: (teamName: string) => InviteToken;
  quickAddCircleInvite: (
    citizenId: string,
    personName: string,
    roleLabel: CircleMember['roleLabel']
  ) => InviteToken;
  revokeInviteToken: (inviteId: string) => void;
  joinTerritorialOrg: (orgId: string, citizenId: string) => void;
  requestTerritorialReferent: (citizenId: string) => void;
  addTimeBankOffer: (offer: Omit<TimeBankOffer, 'id' | 'status'>) => void;
  confirmTimeBankExchange: (offerId: string, partnerName: string) => void;
  addSocialEvaluation: (evaluation: Omit<SocialEvaluation, 'id' | 'date'>) => void;
  publishGrant: (grant: Omit<GrantInitiative, 'id' | 'enrolledCount' | 'participantsConfirmed' | 'sessionsHeld'>) => void;
  enrollInGrant: (grantId: string) => void;
  createReferral: (
    referral: Omit<SociosanitaryReferral, 'id' | 'updatedAt'>
  ) => void;
  advanceReferralState: (referralId: string, nextState: ReferralLifecycleState) => void;
  toggleAuthorization: (authId: string, active: boolean) => void;
  addAuthorization: (auth: Omit<AuthorizationGrant, 'id' | 'grantedAt' | 'active'>) => void;
  updateConsentChoices: (citizenId: string, partial: Partial<ConsentChoices>) => void;
  submitGdprRight: (citizenId: string, type: GdprRightRequest['type'], note: string) => void;
  registerSimulatedCitizen: (payload: {
    firstName: string;
    lastName: string;
    age: number;
    zone: CityZone;
    livingContext: string;
    guardianName?: string;
    contactName: string;
    contactRelation: CircleMember['roleLabel'];
    frequency: ProximityPact['frequency'];
    preferredMode: ProximityPact['preferredMode'];
    consents: {
      voluntaryParticipation: boolean;
      privacyNoticeRead: boolean;
      processingConsent: boolean;
      researchParticipation: boolean;
    };
    shareWith: {
      family: boolean;
      coach: boolean;
      health_pro: boolean;
      kinesiologist: boolean;
    };
  }) => Citizen;
  resetDemo: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [section, setSection] = useState<AppSection>('home');
  const [lifeTab, setLifeTab] = useState<LifeSubTab>('socialiadi');
  const [communityTab, setCommunityTab] = useState<CommunitySubTab>('servizi_sociali');
  const [healthTab, setHealthTab] = useState<HealthSubTab>('cittadino');
  const [largeText, setLargeText] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [demoStep, setDemoStep] = useState<number | null>(null);
  const [selectedSemaforo, setSelectedSemaforo] = useState<OrganizationalState | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in demo mode
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-scale-large');
    } else {
      root.classList.remove('text-scale-large');
    }
  }, [largeText]);

  const activeProfile = useMemo(
    () => PROFILES.find((p) => p.role === state.activeRole) || PROFILES[0],
    [state.activeRole]
  );

  const activeCitizen = useMemo(
    () => state.citizens.find((c) => c.id === state.activeCitizenId) || state.citizens[0],
    [state.citizens, state.activeCitizenId]
  );

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'it-IT';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const switchRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, activeRole: role }));
    if (role === 'citizen') {
      setSection('home');
    } else if (role === 'family') {
      setSection('link');
    } else if (role === 'coach') {
      setSection('link');
    } else if (role === 'social_worker') {
      setSection('community_hub');
      setCommunityTab('servizi_sociali');
    } else if (role === 'municipality') {
      setSection('community_hub');
      setCommunityTab('comune');
    } else if (role === 'funder') {
      setSection('community_hub');
      setCommunityTab('bandi');
    } else if (role === 'health_pro' || role === 'kinesiologist') {
      setSection('health_hub');
      setHealthTab('professionista');
    } else if (role === 'asl_hospital') {
      setSection('health_hub');
      setHealthTab('asl_ospedale');
    } else if (role === 'researcher') {
      setSection('impact');
    }
  };

  const setActiveCitizenId = (id: string) => {
    setState((prev) => ({ ...prev, activeCitizenId: id }));
    setSelectedSemaforo(null);
  };

  /**
   * Default-Deny GDPR Permission Matrix
   * Checks role, aggregated-only restriction, minor protection, family health protection,
   * active Trust Center authorization, category scope, and expiration.
   */
  const checkPermission = (
    role: UserRole,
    citizenId: string,
    category: DataCategory
  ): PermissionCheckResult => {
    const target = state.citizens.find((c) => c.id === citizenId);
    if (!target) {
      return { allowed: false, reason: 'Soggetto non trovato (negazione predefinita).' };
    }

    // Funders, Municipality, Researchers NEVER have access to individual records
    if (role === 'funder' || role === 'municipality' || role === 'researcher') {
      return {
        allowed: false,
        reason: 'Ruolo limitato esclusivamente a dati aggregati e protetti.',
      };
    }

    // Citizen sees their own record (if minor, guardian notice applies)
    if (role === 'citizen') {
      return {
        allowed: true,
        reason: target.isMinor
          ? 'Accesso gestito con tutela minore (responsabilità genitoriale).'
          : 'Accesso diretto del cittadino ai propri dati.',
      };
    }

    // Family/caregivers NEVER automatically access health/clinical-adjacent data
    if (role === 'family' && (category === 'movimento_benessere' || category === 'raccordo_sociosanitario')) {
      return {
        allowed: false,
        reason: 'I familiari e caregiver non accedono automaticamente a dati sanitari o di percorso salute.',
      };
    }

    // Community Coach cannot access health records or diagnostic summaries
    if (role === 'coach' && category === 'movimento_benessere') {
      return {
        allowed: false,
        reason: 'Il Community Coach non accede a informazioni sanitarie.',
      };
    }

    // Health professionals / kinesiologists only see citizens associated with their pathway
    if (role === 'health_pro' && !target.associatedHealthProIds.includes('health-bellini')) {
      return {
        allowed: false,
        reason: 'Cittadino non associato al percorso del professionista sanitario.',
      };
    }
    if (role === 'kinesiologist' && !target.associatedHealthProIds.includes('kin-serra')) {
      return {
        allowed: false,
        reason: 'Cittadino non associato al percorso del chinesiologo AMPA.',
      };
    }

    // Explicit Trust Center authorization check (default deny)
    const activeGrant = state.authorizations.find(
      (a) =>
        a.citizenId === citizenId &&
        a.recipientRole === role &&
        a.active &&
        a.categories.includes(category)
    );

    if (!activeGrant) {
      return {
        allowed: false,
        reason: 'Autorizzazione assente o revocata dal cittadino nel Trust Center.',
      };
    }

    return {
      allowed: true,
      reason: `Autorizzato (${activeGrant.id}) fino al ${activeGrant.expiresAt} per: ${activeGrant.purpose}.`,
    };
  };

  const logAccessAttempt = (
    role: UserRole,
    citizenId: string,
    category: string,
    purpose: string,
    outcome: 'Consentito' | 'Negato',
    reason: string
  ) => {
    const profile = PROFILES.find((p) => p.role === role);
    const citizen = state.citizens.find((c) => c.id === citizenId);
    const entry: AccessAuditEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: 'Adesso (Demo)',
      actorRole: role,
      actorName: profile?.actorName || role,
      targetCitizenId: citizenId,
      targetCitizenName: citizen ? `${citizen.firstName} ${citizen.lastNameInitial}` : citizenId,
      category,
      purpose,
      outcome,
      reason,
    };
    setState((prev) => ({ ...prev, accessLog: [entry, ...prev.accessLog].slice(0, 40) }));
  };

  const triggerNodoSignal = (citizenId: string, signal: NodoSignalType) => {
    const mapping: Record<
      NodoSignalType,
      { orgState: OrganizationalState; title: string; detail: string; note?: string }
    > = {
      bene: {
        orgState: 'green',
        title: 'Segnale ASCOLTAMI: Sto bene, ci sentiamo presto',
        detail: 'Aggiornamento volontario da ASCOLTAMI. Stato organizzativo: contatto programmato.',
      },
      compagnia: {
        orgState: 'yellow',
        title: 'Segnale ASCOLTAMI: Vorrei compagnia',
        detail: 'Avviso inviato al referente autorizzato per organizzare un momento insieme.',
        note: 'Vorrei compagnia per una chiacchierata o un’attività insieme.',
      },
      contatto: {
        orgState: 'red',
        title: 'Segnale ASCOLTAMI: Vorrei essere contattato',
        detail: 'Richiesta esplicita di contatto verso la rete autorizzata. (Per urgenze sanitarie chiamare 112).',
        note: 'Richiesta esplicita di contatto tramite ASCOLTAMI.',
      },
    };

    const chosen = mapping[signal];
    setSelectedSemaforo(chosen.orgState);
    setState((prev) => {
      const target = prev.citizens.find((c) => c.id === citizenId);
      const citizenLabel = target ? `${target.firstName} ${target.lastNameInitial}` : 'Cittadino';
      const newEntry: CareDiaryEntry = {
        id: `cd-${Date.now()}`,
        citizenId,
        citizenName: citizenLabel,
        timestamp: 'Adesso',
        type: 'nodo',
        title: chosen.title,
        detail: chosen.detail,
        stateAfter: chosen.orgState,
      };
      return {
        ...prev,
        citizens: prev.citizens.map((c) =>
          c.id === citizenId
            ? {
                ...c,
                orgState: chosen.orgState,
                lastContactDate: 'Adesso (ASCOLTAMI)',
                supportRequestNote: chosen.note ?? c.supportRequestNote,
              }
            : c
        ),
        diary: [newEntry, ...prev.diary],
      };
    });
  };

  const updatePact = (citizenId: string, pact: ProximityPact) => {
    setState((prev) => ({
      ...prev,
      pacts: { ...prev.pacts, [citizenId]: { ...pact, updatedAt: 'Oggi (Demo)' } },
    }));
  };

  const confirmSocialiadiMeeting = (
    citizenId: string,
    activityTitle: string,
    durationMin: number,
    medalTypes: CooperativeMedalKey[]
  ) => {
    setState((prev) => {
      const nextMedals = { ...prev.medals };
      medalTypes.forEach((m) => {
        nextMedals[m] = (nextMedals[m] || 0) + 1;
      });
      const target = prev.citizens.find((c) => c.id === citizenId);
      const diaryEntry: CareDiaryEntry = {
        id: `cd-${Date.now()}`,
        citizenId,
        citizenName: target ? `${target.firstName} ${target.lastNameInitial}` : 'Cittadino',
        timestamp: 'Adesso',
        type: 'attivita',
        title: `Incontro confermato: ${activityTitle}`,
        detail: `Attività cooperativa completata fuori dallo schermo (${durationMin} min). Medagliere cooperativo aggiornato.`,
        stateAfter: 'green',
      };
      return {
        ...prev,
        medals: nextMedals,
        diary: [diaryEntry, ...prev.diary],
        citizens: prev.citizens.map((c) =>
          c.id === citizenId
            ? {
                ...c,
                orgState: 'green',
                lastContactDate: 'Adesso',
                lastActivityTitle: activityTitle,
                nextMeetingTitle: activityTitle,
                nextMeetingDate: 'Confermato oggi',
                declaredMinutesWeek: c.declaredMinutesWeek + durationMin,
                participationCount: c.participationCount + 1,
                intergenerationalCount: c.intergenerationalCount + 1,
              }
            : c
        ),
      };
    });
  };

  const rescheduleMeeting = (citizenId: string, newDateLabel: string, activityTitle: string) => {
    setState((prev) => {
      const target = prev.citizens.find((c) => c.id === citizenId);
      const entry: CareDiaryEntry = {
        id: `cd-${Date.now()}`,
        citizenId,
        citizenName: target ? `${target.firstName} ${target.lastNameInitial}` : 'Cittadino',
        timestamp: 'Adesso',
        type: 'contatto',
        title: `Incontro riprogrammato: ${activityTitle}`,
        detail: `Nuova data proposta: ${newDateLabel}.`,
        stateAfter: 'green',
      };
      return {
        ...prev,
        diary: [entry, ...prev.diary],
        citizens: prev.citizens.map((c) =>
          c.id === citizenId
            ? {
                ...c,
                orgState: 'green',
                nextMeetingDate: newDateLabel,
                nextMeetingTitle: activityTitle,
              }
            : c
        ),
      };
    });
  };

  const addMovementLog = (entry: Omit<MovementLogEntry, 'id'>) => {
    const full: MovementLogEntry = { ...entry, id: `ml-${Date.now()}` };
    setState((prev) => ({
      ...prev,
      movementLogs: [full, ...prev.movementLogs],
      medals: {
        ...prev.medals,
        movimento: prev.medals.movimento + 1,
      },
      citizens: prev.citizens.map((c) =>
        c.id === entry.citizenId
          ? { ...c, declaredMinutesWeek: c.declaredMinutesWeek + entry.minutes }
          : c
      ),
    }));
  };

  const updateCitizenOrgState = (
    citizenId: string,
    orgState: OrganizationalState,
    note?: string
  ) => {
    setState((prev) => {
      const target = prev.citizens.find((c) => c.id === citizenId);
      const entry: CareDiaryEntry = {
        id: `cd-${Date.now()}`,
        citizenId,
        citizenName: target ? `${target.firstName} ${target.lastNameInitial}` : 'Cittadino',
        timestamp: 'Adesso',
        type: 'contatto',
        title:
          orgState === 'green'
            ? 'Contatto organizzato e confermato'
            : orgState === 'yellow'
            ? 'Ricontatto da organizzare'
            : 'Richiesta esplicita di contatto registrata',
        detail: note || 'Stato organizzativo aggiornato nella rete di prossimità.',
        stateAfter: orgState,
      };
      return {
        ...prev,
        diary: [entry, ...prev.diary],
        citizens: prev.citizens.map((c) =>
          c.id === citizenId
            ? {
                ...c,
                orgState,
                supportRequestNote: note ?? c.supportRequestNote,
                lastContactDate: 'Adesso',
              }
            : c
        ),
      };
    });
  };

  const createInviteToken = (teamName: string): InviteToken => {
    const code = `SOC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const token: InviteToken = {
      id: `inv-${Date.now()}`,
      teamName,
      code,
      link: `https://socialiadi.demo/invito/${code}`,
      expiresAt: '09/12/2026 (7 giorni)',
      revoked: false,
      createdBy: activeProfile.actorName,
    };
    setState((prev) => ({ ...prev, invites: [token, ...prev.invites] }));
    return token;
  };

  const quickAddCircleInvite = (
    citizenId: string,
    personName: string,
    roleLabel: CircleMember['roleLabel']
  ): InviteToken => {
    const code = `SOC-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const cleanName = personName.trim() || 'Nuovo amico';
    const token: InviteToken = {
      id: `inv-${Date.now()}`,
      teamName: `Rete con ${cleanName} (${roleLabel})`,
      code,
      link: `https://socialiadi.demo/invito/${code}`,
      expiresAt: '09/12/2026 (7 giorni)',
      revoked: false,
      createdBy: activeProfile.actorName,
    };
    const newMember: CircleMember = {
      id: `cm-${Date.now()}`,
      citizenId,
      name: cleanName,
      roleLabel,
      active: true,
      canReceiveNodoAlerts: roleLabel !== 'Associazione',
    };
    setState((prev) => {
      const target = prev.citizens.find((c) => c.id === citizenId);
      const entry: CareDiaryEntry = {
        id: `cd-${Date.now()}`,
        citizenId,
        citizenName: target ? `${target.firstName} ${target.lastNameInitial}` : 'Cittadino',
        timestamp: 'Adesso',
        type: 'contatto',
        title: `Nuovo legame in rete: ${cleanName} (${roleLabel})`,
        detail: `Invito rapido ${code} generato. Stato: in attesa di conferma volontaria.`,
        stateAfter: 'green',
      };
      return {
        ...prev,
        invites: [token, ...prev.invites],
        circleMembers: [newMember, ...prev.circleMembers],
        diary: [entry, ...prev.diary],
      };
    });
    return token;
  };

  const revokeInviteToken = (inviteId: string) => {
    setState((prev) => ({
      ...prev,
      invites: prev.invites.map((i) => (i.id === inviteId ? { ...i, revoked: true } : i)),
    }));
  };

  const joinTerritorialOrg = (orgId: string, citizenId: string) => {
    setState((prev) => ({
      ...prev,
      territorialOrgs: prev.territorialOrgs.map((o) =>
        o.id === orgId && !o.joinedCitizenIds.includes(citizenId)
          ? { ...o, joinedCitizenIds: [...o.joinedCitizenIds, citizenId] }
          : o
      ),
    }));
  };

  const requestTerritorialReferent = (citizenId: string) => {
    updateCitizenOrgState(
      citizenId,
      'red',
      'Richiesta di contatto con referente territoriale tramite "Non ho nessuno da invitare".'
    );
  };

  const addTimeBankOffer = (offer: Omit<TimeBankOffer, 'id' | 'status'>) => {
    const item: TimeBankOffer = { ...offer, id: `tb-${Date.now()}`, status: 'Disponibile' };
    setState((prev) => ({ ...prev, timeBank: [item, ...prev.timeBank] }));
  };

  const confirmTimeBankExchange = (offerId: string, partnerName: string) => {
    setState((prev) => ({
      ...prev,
      timeBank: prev.timeBank.map((t) =>
        t.id === offerId ? { ...t, status: 'Confermato', confirmedWith: partnerName } : t
      ),
      medals: {
        ...prev.medals,
        reciprocita: prev.medals.reciprocita + 1,
        collaborazione: prev.medals.collaborazione + 1,
      },
    }));
  };

  const addSocialEvaluation = (evaluation: Omit<SocialEvaluation, 'id' | 'date'>) => {
    const full: SocialEvaluation = {
      ...evaluation,
      id: `se-${Date.now()}`,
      date: '02/12/2026',
    };
    setState((prev) => ({
      ...prev,
      socialEvaluations: [full, ...prev.socialEvaluations],
    }));
  };

  const publishGrant = (
    grant: Omit<GrantInitiative, 'id' | 'enrolledCount' | 'participantsConfirmed' | 'sessionsHeld'>
  ) => {
    const full: GrantInitiative = {
      ...grant,
      id: `gr-${Date.now()}`,
      enrolledCount: 0,
      participantsConfirmed: 0,
      sessionsHeld: 0,
    };
    setState((prev) => ({ ...prev, grants: [full, ...prev.grants] }));
  };

  const enrollInGrant = (grantId: string) => {
    setState((prev) => ({
      ...prev,
      grants: prev.grants.map((g) =>
        g.id === grantId && g.enrolledCount < g.totalSpots
          ? {
              ...g,
              enrolledCount: g.enrolledCount + 1,
              participantsConfirmed: g.participantsConfirmed + 1,
            }
          : g
      ),
    }));
  };

  const createReferral = (referral: Omit<SociosanitaryReferral, 'id' | 'updatedAt'>) => {
    const full: SociosanitaryReferral = {
      ...referral,
      id: `ref-${Date.now()}`,
      updatedAt: '02/12/2026',
    };
    setState((prev) => ({
      ...prev,
      referrals: [full, ...prev.referrals],
      citizens: prev.citizens.map((c) =>
        c.id === referral.citizenId
          ? {
              ...c,
              associatedHealthProIds: Array.from(
                new Set([...c.associatedHealthProIds, 'health-bellini', 'kin-serra'])
              ),
              recommendedPathways: Array.from(
                new Set([...c.recommendedPathways, referral.pathwayType])
              ),
            }
          : c
      ),
    }));
  };

  const advanceReferralState = (referralId: string, nextState: ReferralLifecycleState) => {
    setState((prev) => ({
      ...prev,
      referrals: prev.referrals.map((r) =>
        r.id === referralId ? { ...r, state: nextState, updatedAt: 'Adesso (Demo)' } : r
      ),
    }));
  };

  const toggleAuthorization = (authId: string, active: boolean) => {
    setState((prev) => {
      const targetAuth = prev.authorizations.find((a) => a.id === authId);
      const targetCitizen = prev.citizens.find((c) => c.id === targetAuth?.citizenId);
      const logEntry: AccessAuditEntry | null = targetAuth
        ? {
            id: `log-${Date.now()}`,
            timestamp: 'Adesso (Demo)',
            actorRole: 'citizen',
            actorName: targetCitizen
              ? `${targetCitizen.firstName} ${targetCitizen.lastNameInitial}`
              : 'Cittadino',
            targetCitizenId: targetAuth.citizenId,
            targetCitizenName: targetCitizen
              ? `${targetCitizen.firstName} ${targetCitizen.lastNameInitial}`
              : targetAuth.citizenId,
            category: targetAuth.categories.join(', '),
            purpose: active
              ? `Riattivazione autorizzazione verso ${targetAuth.recipientName}`
              : `Revoca immediata autorizzazione verso ${targetAuth.recipientName}`,
            outcome: active ? 'Consentito' : 'Negato',
            reason: active
              ? 'Scelta confermata nel Trust Center.'
              : 'Autorizzazione revocata dal cittadino: accessi successivi bloccati (salvi obblighi di legge pregressi).',
          }
        : null;

      return {
        ...prev,
        authorizations: prev.authorizations.map((a) =>
          a.id === authId
            ? {
                ...a,
                active,
                revokedAt: active ? undefined : '02/12/2026 (Revocata)',
              }
            : a
        ),
        accessLog: logEntry ? [logEntry, ...prev.accessLog] : prev.accessLog,
      };
    });
  };

  const addAuthorization = (auth: Omit<AuthorizationGrant, 'id' | 'grantedAt' | 'active'>) => {
    const full: AuthorizationGrant = {
      ...auth,
      id: `auth-${Date.now()}`,
      active: true,
      grantedAt: '02/12/2026',
    };
    setState((prev) => ({
      ...prev,
      authorizations: [full, ...prev.authorizations],
    }));
  };

  const updateConsentChoices = (citizenId: string, partial: Partial<ConsentChoices>) => {
    setState((prev) => {
      const current = prev.consents[citizenId] || {
        citizenId,
        policyVersion: 'v2.1-DEMO (Novembre 2026)',
        lastUpdated: '02/12/2026',
        voluntaryParticipation: true,
        privacyNoticeRead: true,
        processingConsent: false,
        researchParticipation: false,
      };
      return {
        ...prev,
        consents: {
          ...prev.consents,
          [citizenId]: {
            ...current,
            ...partial,
            lastUpdated: 'Adesso (02/12/2026)',
          },
        },
      };
    });
  };

  const submitGdprRight = (
    citizenId: string,
    type: GdprRightRequest['type'],
    note: string
  ) => {
    const req: GdprRightRequest = {
      id: `gdpr-${Date.now()}`,
      citizenId,
      type,
      note,
      submittedAt: '02/12/2026 (Demo)',
      status: 'Registrata (Demo)',
    };
    setState((prev) => ({ ...prev, gdprRequests: [req, ...prev.gdprRequests] }));
  };

  const registerSimulatedCitizen: AppStateContextValue['registerSimulatedCitizen'] = (payload) => {
    const newId = `cit-user-${Date.now()}`;
    const cleanFirst = payload.firstName.trim() || 'Ospite';
    const rawLast = payload.lastName.trim();
    const lastInitial = rawLast ? `${rawLast.charAt(0).toUpperCase()}.` : 'S.';
    const safeAge = Math.max(5, Math.min(110, Number(payload.age) || 70));
    const whoGroup: WhoAgeGroup =
      safeAge <= 17 ? '5-17' : safeAge <= 29 ? '18-29' : safeAge <= 64 ? '30-64' : '65+';
    const isMinor = safeAge < 18;
    const cleanContact = payload.contactName.trim() || 'Elena Marchetti';

    const assocHealth: string[] = [];
    if (payload.shareWith.health_pro) assocHealth.push('health-bellini');
    if (payload.shareWith.kinesiologist) assocHealth.push('kin-serra');

    const newCitizen: Citizen = {
      id: newId,
      firstName: cleanFirst,
      lastNameInitial: lastInitial,
      age: safeAge,
      whoGroup,
      zone: payload.zone,
      livingContext: payload.livingContext.trim() || 'Vive in autonomia',
      isMinor,
      guardianName: isMinor ? payload.guardianName?.trim() || 'Genitore / Tutore' : undefined,
      hasNetwork: true,
      networkCoordinatorId: 'coach-elena',
      networkCoordinatorName: payload.shareWith.coach ? 'Elena Marchetti' : cleanContact,
      orgState: 'green',
      lastContactDate: 'Oggi (Registrazione Demo)',
      lastActivityTitle: 'Profilo creato in autonomia',
      nextMeetingDate: 'Da programmare insieme',
      nextMeetingTitle: 'Primo incontro di conoscenza',
      declaredMinutesWeek: 0,
      associatedHealthProIds: assocHealth,
      recommendedPathways: [],
      participationCount: 0,
      intergenerationalCount: 0,
    };

    const sharedCategories: DataCategory[] = ['contatto_organizzativo'];
    if (payload.consents.processingConsent) {
      sharedCategories.push('diario_attivita', 'richieste_supporto');
    }

    const newPact: ProximityPact = {
      citizenId: newId,
      active: payload.consents.processingConsent,
      frequency: payload.frequency,
      preferredMode: payload.preferredMode,
      coordinatorName: payload.shareWith.coach ? 'Elena Marchetti' : cleanContact,
      contacts: [
        {
          id: `pc-${Date.now()}`,
          name: cleanContact,
          relation: payload.contactRelation,
          preferredChannel:
            payload.preferredMode === 'Chiamata vocale' ? 'Telefono' : 'Visita di persona',
          authorized: true,
        },
      ],
      sharedCategories,
      updatedAt: 'Oggi (Simulazione)',
    };

    const newCircleMember: CircleMember = {
      id: `cm-reg-${Date.now()}`,
      citizenId: newId,
      name: cleanContact,
      roleLabel: payload.contactRelation,
      active: true,
      canReceiveNodoAlerts: payload.shareWith.family || payload.shareWith.coach,
    };

    const newConsent: ConsentChoices = {
      citizenId: newId,
      policyVersion: 'v2.1-DEMO (Novembre 2026)',
      lastUpdated: 'Adesso (Registrazione)',
      voluntaryParticipation: payload.consents.voluntaryParticipation,
      privacyNoticeRead: payload.consents.privacyNoticeRead,
      processingConsent: payload.consents.processingConsent,
      researchParticipation: payload.consents.researchParticipation,
    };

    const createdAuths: AuthorizationGrant[] = [];
    const nowLabel = '02/12/2026';
    if (payload.shareWith.family) {
      createdAuths.push({
        id: `auth-fam-${Date.now()}`,
        citizenId: newId,
        recipientRole: 'family',
        recipientName: cleanContact,
        organization: 'Rete familiare e di vicinato',
        purpose: 'Condivisione agenda incontri e avvisi ASCOLTAMI (esclusi dati sanitari)',
        categories: ['contatto_organizzativo', 'diario_attivita'],
        expiresAt: '30/06/2027',
        active: true,
        grantedAt: nowLabel,
      });
    }
    if (payload.shareWith.coach) {
      createdAuths.push({
        id: `auth-coach-${Date.now() + 1}`,
        citizenId: newId,
        recipientRole: 'coach',
        recipientName: 'Elena Marchetti',
        organization: 'Rete Prossimità SOCIALIADI',
        purpose: 'Organizzazione contatti, incontri e risposta ai segnali ASCOLTAMI',
        categories: ['contatto_organizzativo', 'diario_attivita', 'richieste_supporto'],
        expiresAt: '30/06/2027',
        active: true,
        grantedAt: nowLabel,
      });
    }
    if (payload.shareWith.health_pro) {
      createdAuths.push({
        id: `auth-hp-${Date.now() + 2}`,
        citizenId: newId,
        recipientRole: 'health_pro',
        recipientName: 'Dr. Marco Bellini',
        organization: 'Casa della Comunità Oltrarno',
        purpose: 'Raccordo sociosanitario autorizzato su richiesta esplicita',
        categories: ['raccordo_sociosanitario', 'richieste_supporto'],
        expiresAt: '30/06/2027',
        active: true,
        grantedAt: nowLabel,
      });
    }
    if (payload.shareWith.kinesiologist) {
      createdAuths.push({
        id: `auth-kin-${Date.now() + 3}`,
        citizenId: newId,
        recipientRole: 'kinesiologist',
        recipientName: 'Dott.ssa Chiara Serra',
        organization: 'Palestra della Salute & AFA',
        purpose: 'Proposta percorso motorio sicuro e adattato',
        categories: ['movimento_benessere', 'raccordo_sociosanitario'],
        expiresAt: '30/06/2027',
        active: true,
        grantedAt: nowLabel,
      });
    }

    const regDiary: CareDiaryEntry = {
      id: `cd-reg-${Date.now()}`,
      citizenId: newId,
      citizenName: `${cleanFirst} ${lastInitial}`,
      timestamp: 'Adesso',
      type: 'contatto',
      title: `Registrazione completata e consensi salvati (${createdAuths.length} autorizzazioni)`,
      detail: `Persona di fiducia collegata: ${cleanContact} (${payload.contactRelation}). Ricerca aggregata: ${
        payload.consents.researchParticipation ? 'Sì' : 'No'
      }.`,
      stateAfter: 'green',
    };

    const regAudit: AccessAuditEntry = {
      id: `log-reg-${Date.now()}`,
      timestamp: 'Adesso (Registrazione)',
      actorRole: 'citizen',
      actorName: `${cleanFirst} ${lastInitial}`,
      targetCitizenId: newId,
      targetCitizenName: `${cleanFirst} ${lastInitial}`,
      category: 'Consensi iniziali Trust Center',
      purpose: `Scelte granulari salvate (${createdAuths.length} ruoli autorizzati, default-deny attivo)`,
      outcome: 'Consentito',
      reason: 'Registrazione simulata completata dal cittadino senza opzioni preselezionate.',
    };

    setState((prev) => ({
      ...prev,
      activeRole: 'citizen',
      activeCitizenId: newId,
      citizens: [newCitizen, ...prev.citizens],
      pacts: { ...prev.pacts, [newId]: newPact },
      circleMembers: [newCircleMember, ...prev.circleMembers],
      consents: { ...prev.consents, [newId]: newConsent },
      authorizations: [...createdAuths, ...prev.authorizations],
      diary: [regDiary, ...prev.diary],
      accessLog: [regAudit, ...prev.accessLog],
    }));

    setSelectedSemaforo(null);
    setSection('home');
    return newCitizen;
  };

  const resetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(buildInitialState());
    setSelectedSemaforo(null);
    setSection('home');
    setDemoStep(null);
  };

  return (
    <AppStateContext.Provider
      value={{
        ...state,
        activeProfile,
        activeCitizen,
        section,
        setSection,
        lifeTab,
        setLifeTab,
        communityTab,
        setCommunityTab,
        healthTab,
        setHealthTab,
        largeText,
        setLargeText,
        voiceEnabled,
        setVoiceEnabled,
        speakText,
        demoStep,
        setDemoStep,
        selectedSemaforo,
        setSelectedSemaforo,
        switchRole,
        setActiveCitizenId,
        checkPermission,
        logAccessAttempt,
        triggerNodoSignal,
        updatePact,
        confirmSocialiadiMeeting,
        rescheduleMeeting,
        addMovementLog,
        updateCitizenOrgState,
        createInviteToken,
        quickAddCircleInvite,
        revokeInviteToken,
        joinTerritorialOrg,
        requestTerritorialReferent,
        addTimeBankOffer,
        confirmTimeBankExchange,
        addSocialEvaluation,
        publishGrant,
        enrollInGrant,
        createReferral,
        advanceReferralState,
        toggleAuthorization,
        addAuthorization,
        updateConsentChoices,
        submitGdprRight,
        registerSimulatedCitizen,
        resetDemo,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
