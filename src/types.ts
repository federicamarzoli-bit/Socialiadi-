export type UserRole =
  | 'citizen'
  | 'family'
  | 'coach'
  | 'social_worker'
  | 'municipality'
  | 'health_pro'
  | 'kinesiologist'
  | 'asl_hospital'
  | 'funder'
  | 'researcher';

export type AppSection =
  | 'home'
  | 'login'
  | 'state_green'
  | 'state_yellow'
  | 'state_red'
  | 'care'
  | 'life'
  | 'link'
  | 'community_hub'
  | 'health_hub'
  | 'evidence_lab'
  | 'trust_center'
  | 'impact';

export type LifeSubTab = 'socialiadi' | 'movimento' | 'casa_attiva' | 'a_tavola';
export type CommunitySubTab = 'servizi_sociali' | 'comune' | 'bandi';
export type HealthSubTab = 'cittadino' | 'professionista' | 'asl_ospedale' | 'raccordo';

export type OrganizationalState = 'green' | 'yellow' | 'red';
// green = contatto programmato
// yellow = ricontatto da organizzare
// red = richiesta esplicita di contatto

export type WhoAgeGroup = '5-17' | '18-29' | '30-64' | '65+';

export type CityZone = 'Centro Storico' | 'Oltrarno' | 'Colline Est' | 'Quartiere Giardino';

export type DataCategory =
  | 'contatto_organizzativo'
  | 'diario_attivita'
  | 'movimento_benessere'
  | 'richieste_supporto'
  | 'raccordo_sociosanitario';

export interface ProfileDefinition {
  role: UserRole;
  label: string;
  actorName: string;
  actorSubtitle: string;
  organization: string;
  activeCitizenFocusId?: string;
  isInstitutional: boolean;
  aggregatedOnly: boolean;
}

export interface Citizen {
  id: string;
  firstName: string;
  lastNameInitial: string;
  age: number;
  whoGroup: WhoAgeGroup;
  zone: CityZone;
  livingContext: string;
  isMinor: boolean;
  guardianName?: string;
  hasNetwork: boolean;
  networkCoordinatorId: string;
  networkCoordinatorName: string;
  orgState: OrganizationalState;
  lastContactDate: string;
  lastActivityTitle: string;
  nextMeetingDate: string;
  nextMeetingTitle: string;
  declaredMinutesWeek: number;
  supportRequestNote?: string;
  declaredDifficulty?: string;
  associatedHealthProIds: string[];
  recommendedPathways: string[];
  participationCount: number;
  intergenerationalCount: number;
}

export interface ProximityContact {
  id: string;
  name: string;
  relation: string;
  preferredChannel: 'Telefono' | 'Visita di persona' | 'Messaggio familiare';
  authorized: boolean;
}

export interface ProximityPact {
  citizenId: string;
  active: boolean;
  frequency: 'Quotidiano' | 'Ogni 2-3 giorni' | 'Settimanale';
  preferredMode: 'Chiamata vocale' | 'Visita di prossimità' | 'Passeggiata insieme';
  coordinatorName: string;
  contacts: ProximityContact[];
  sharedCategories: DataCategory[];
  updatedAt: string;
}

export interface CareDiaryEntry {
  id: string;
  citizenId: string;
  citizenName: string;
  timestamp: string;
  type: 'nodo' | 'attivita' | 'contatto' | 'raccordo';
  title: string;
  detail: string;
  stateAfter: OrganizationalState;
}

export type NodoSignalType = 'bene' | 'compagnia' | 'contatto';

export type SocialiadiCategory =
  | 'Movimento'
  | 'Memoria'
  | 'Creatività'
  | 'Alimentazione'
  | 'Scambio competenze';

export type ParticipantRole =
  | 'Giocatore'
  | 'Narratore'
  | 'Giudice gentile'
  | 'Capitano'
  | 'Ideatore';

export interface SocialiadiActivity {
  id: string;
  title: string;
  category: SocialiadiCategory;
  durationMin: number;
  materials: string[];
  instructions: string[];
  inclusiveAdaptations: string;
  objective: string;
  precautions: string;
  suggestedRoles: ParticipantRole[];
  motifColor: 'forest' | 'terracotta' | 'ochre' | 'powder' | 'sage';
}

export type CooperativeMedalKey =
  | 'partecipazione'
  | 'continuita'
  | 'movimento'
  | 'collaborazione'
  | 'reciprocita';

export interface CooperativeMedals {
  partecipazione: number;
  continuita: number;
  movimento: number;
  collaborazione: number;
  reciprocita: number;
}

export type MotorCategory =
  | 'Resistenza'
  | 'Forza'
  | 'Equilibrio'
  | 'Coordinazione'
  | 'Mobilità'
  | 'Abilità fondamentali';

export type MotorIntensity = 'Leggera' | 'Moderata' | 'Vigorosa adattata';

export interface MotorExercise {
  id: string;
  title: string;
  category: MotorCategory;
  targetGroups: WhoAgeGroup[];
  durationMin: number;
  intensity: MotorIntensity;
  repetitions: string;
  setting: 'Casa' | 'Parco / Cortile' | 'Da seduti / Appoggio stabile';
  materials: string[];
  instructions: string[];
  adaptations: string;
  precautions: string;
  evidenceSourceId: string;
  evidenceSourceLabel: string;
}

export interface MovementLogEntry {
  id: string;
  citizenId: string;
  date: string;
  activityTitle: string;
  minutes: number;
  intensity: MotorIntensity;
  category: MotorCategory;
  withOthers: boolean;
}

export interface CasaAttivaZone {
  id: string;
  name: string;
  subtitle: string;
  affordancePrinciple: string;
  movementOpportunities: string[];
  relationOpportunities: string[];
  safetyReminder: string;
  printablePrompt: string;
}

export interface CircleMember {
  id: string;
  citizenId: string;
  name: string;
  roleLabel: 'Familiare' | 'Giovane' | 'Vicino' | 'Caregiver' | 'Volontario' | 'Associazione' | 'Amico';
  active: boolean;
  canReceiveNodoAlerts: boolean;
}

export interface InviteToken {
  id: string;
  teamName: string;
  code: string;
  link: string;
  expiresAt: string;
  revoked: boolean;
  createdBy: string;
}

export interface TerritorialOrg {
  id: string;
  name: string;
  type: 'Centro Anziani' | 'Associazione Sportiva' | 'Biblioteca Civica' | 'Gruppo di Cammino' | 'Volontariato';
  zone: CityZone;
  schedule: string;
  activityTitle: string;
  referentName: string;
  joinedCitizenIds: string[];
}

export interface TimeBankOffer {
  id: string;
  authorName: string;
  authorAge: number;
  kind: 'Offerta' | 'Richiesta';
  skillTitle: string;
  description: string;
  durationHours: number;
  zone: CityZone;
  status: 'Disponibile' | 'Confermato';
  confirmedWith?: string;
}

export interface SocialEvaluation {
  id: string;
  citizenId: string;
  citizenName: string;
  operatorName: string;
  date: string;
  priority: 'Ordinaria' | 'Attenzione organizzativa' | 'Prioritaria motivata';
  motivation: string;
  plannedIntervention: string;
  followUpDate: string;
}

export interface GrantInitiative {
  id: string;
  title: string;
  promoter: string;
  category: 'Gruppo di cammino' | 'Bando territoriale' | 'Laboratorio intergenerazionale' | 'Prevenzione sociosanitaria';
  recipients: string;
  requirements: string;
  duration: string;
  totalSpots: number;
  enrolledCount: number;
  enrollmentMethod: string;
  zone: CityZone;
  participantsConfirmed: number;
  sessionsHeld: number;
}

export type ReferralLifecycleState =
  | 'Proposta'
  | 'Autorizzazione'
  | 'Inoltro'
  | 'Ricezione'
  | 'Contatto'
  | 'Avvio'
  | 'Conclusione'
  | 'Rifiuto'
  | 'Revoca';

export interface SociosanitaryReferral {
  id: string;
  citizenId: string;
  citizenName: string;
  fromRole: string;
  toRole: string;
  pathwayType:
    | 'Gruppo di cammino'
    | 'Attività intergenerazionale'
    | 'Volontariato'
    | 'Attività Fisica Adattata (AFA)'
    | 'Esercizio Fisico Strutturato (EFS)'
    | 'Palestra della Salute'
    | 'Percorso motorio supervisionato';
  summaryNote: string;
  requiresAuthorization: boolean;
  authorizedByCitizen: boolean;
  state: ReferralLifecycleState;
  assignedReferent: string;
  updatedAt: string;
}

export interface AuthorizationGrant {
  id: string;
  citizenId: string;
  recipientRole: UserRole;
  recipientName: string;
  organization: string;
  purpose: string;
  categories: DataCategory[];
  expiresAt: string;
  active: boolean;
  grantedAt: string;
  revokedAt?: string;
}

export interface ConsentChoices {
  citizenId: string;
  policyVersion: string;
  lastUpdated: string;
  voluntaryParticipation: boolean;
  privacyNoticeRead: boolean;
  processingConsent: boolean;
  researchParticipation: boolean;
}

export interface AccessAuditEntry {
  id: string;
  timestamp: string;
  actorRole: UserRole;
  actorName: string;
  targetCitizenId: string;
  targetCitizenName: string;
  category: string;
  purpose: string;
  outcome: 'Consentito' | 'Negato';
  reason: string;
}

export interface GdprRightRequest {
  id: string;
  citizenId: string;
  type: 'Accesso (Art. 15)' | 'Rettifica (Art. 16)' | 'Cancellazione (Art. 17)' | 'Limitazione (Art. 18)';
  note: string;
  submittedAt: string;
  status: 'Registrata (Demo)';
}

export interface EvidenceSource {
  id: string;
  title: string;
  authorsOrOrg: string;
  year: number;
  evidenceType: 'Raccomandazione ufficiale' | 'Evidenza scientifica' | 'Normativa / Indirizzo' | 'Adattamento progettuale SOCIALIADI';
  url?: string;
  summary: string;
  practicalApplication: string;
}
