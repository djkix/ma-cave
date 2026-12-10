/** `body` : corps JSON de la réponse en erreur, quand il y en a un (ex. `duplicate` d'un 409). */
export class ApiError extends Error {
  constructor(public readonly status: number, message: string, public readonly body?: unknown) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    credentials: 'include',
    headers: init.body instanceof FormData ? init.headers : { 'Content-Type': 'application/json', ...init.headers },
  });
  if (!res.ok) {
    let message = res.statusText;
    let body: unknown;
    try {
      body = await res.json();
      if (typeof (body as { message?: unknown }).message === 'string') message = (body as { message: string }).message;
    } catch {
      /* corps non JSON */
    }
    throw new ApiError(res.status, message, body);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  if (text === '') return undefined as T;
  return JSON.parse(text) as T;
}

export type AccountStatus = 'PENDING' | 'ACTIVE' | 'BLOCKED';
export type CaveRole = 'OWNER' | 'VIEWER';
export interface CaveSummary { id: string; name: string; role: CaveRole }

export interface Me {
  id: string;
  email: string;
  displayName: string | null;
  isAdmin: boolean;
  status: AccountStatus;
  /** Caves accessibles, la sienne (OWNER) d'abord ; vide pour un compte en attente. */
  caves: CaveSummary[];
  /** Cave courante de la session, `null` sans cave. */
  currentCaveId: string | null;
}

/** Santé de l'API, avec la version du serveur : public, sans session. */
export const getHealth = () => apiFetch<{ status: string; version: string }>('/health');

export const getMe = () => apiFetch<Me>('/auth/me');
/** Change la cave courante de la session ; répond à la forme de /auth/me. */
export const setCurrentCave = (caveId: string) =>
  apiFetch<Me>('/auth/current-cave', { method: 'PUT', body: JSON.stringify({ caveId }) });
export const localLogin = (email: string, password: string) =>
  apiFetch<Me>('/auth/local-login', { method: 'POST', body: JSON.stringify({ email, password }) });
export const logout = () => apiFetch<{ ok: true }>('/auth/logout', { method: 'POST' });

export interface AdminUser {
  id: string;
  email: string;
  displayName: string | null;
  status: AccountStatus;
  isAdmin: boolean;
  isBreakGlass: boolean;
  createdAt: string;
  lastLoginAt: string | null;
  /** Vrai si le compte possède déjà une cave (OWNER). */
  hasCave: boolean;
}
export const getAdminUsers = () => apiFetch<AdminUser[]>('/admin/users');
export const updateAdminUser = (id: string, patch: { status?: AdminUser['status']; isAdmin?: boolean }) =>
  apiFetch<AdminUser>(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });

/** Inscriptions en attente de validation (comptes PENDING), du plus ancien au plus récent. */
export interface Registration { id: string; email: string; displayName: string | null; createdAt: string }
export const getRegistrations = () => apiFetch<Registration[]>('/admin/registrations');
export const validateRegistration = (id: string) =>
  apiFetch<{ id: string; status: 'ACTIVE'; cave: { id: string; name: string } }>(`/admin/registrations/${id}/validate`, { method: 'POST' });
/** Adresse autorisée d'avance : compte actif et sa cave, rattaché à la première connexion Google. */
export const authorizeEmail = (email: string) =>
  apiFetch<{ id: string; status: 'ACTIVE'; cave: { id: string; name: string } }>('/admin/users', { method: 'POST', body: JSON.stringify({ email }) });
export const refuseRegistration = (id: string) =>
  apiFetch<{ id: string; status: 'BLOCKED' }>(`/admin/registrations/${id}/refuse`, { method: 'POST' });
export const createUserCave = (userId: string) =>
  apiFetch<{ id: string; name: string }>(`/admin/users/${userId}/cave`, { method: 'POST' });

/** `spentThisMonthCents` : dépense globale du mois, celle que compare le plafond. */
export interface AdminBudget { caveShare: number; invitedShare: number; capCents: number; spentThisMonthCents: number }
export const getAdminBudget = () => apiFetch<AdminBudget>('/admin/budget');
export const putAdminBudget = (shares: { caveShare: number; invitedShare: number }) =>
  apiFetch<AdminBudget>('/admin/budget', { method: 'PUT', body: JSON.stringify(shares) });

/** Usage d'un appel Gemini, tel que noté dans le journal des appels (api `gemini_call`). */
export type GeminiUsageKind = 'LECTURE_ENTREE' | 'LECTURE_SORTIE' | 'ACCORDS' | 'DESCRIPTIF' | 'RECHERCHE_IMAGE' | 'ANALYSE_PLAN' | 'ACCORDS_PLAT' | 'CARACTERISATION';
/** Une ligne par jour (Europe/Paris, AAAA-MM-JJ), par usage et par modèle (null : appel d'avant la 2.19). */
export interface GeminiUsageRow {
  day: string; usage: GeminiUsageKind; model: string | null; ok: number; refused503: number; refused429: number; errors: number; costCents: number;
}
export interface GeminiUsage {
  rows: GeminiUsageRow[];
  totals: { ok: number; refused: number; errors: number; costCents: number };
  /**
   * Attente en cours : pause commune après un refus de Google, ou limite de débit atteinte (`reason` QUOTA_*) ;
   * `until` en ISO, null sans attente ; `message` : texte d'une attente de quota, null sinon.
   */
  pause: { until: string | null; reason: string | null; message: string | null };
}
export const getGeminiUsage = (days: number) => apiFetch<GeminiUsage>(`/admin/gemini-usage?days=${days}`);

/** Limites de débit Gemini : requêtes par minute, jetons par minute, requêtes par jour. */
export interface GeminiLimits { rpm: number; tpm: number; rpd: number }
/**
 * Requêtes du jour et limites d'un modèle ; `exhaustedUntil` : quota du jour atteint, jusqu'à quand ;
 * `asideUntil` : mis de côté 15 min (lent ou saturé), jusqu'à quand.
 */
export interface GeminiModelDayUsage { model: string; requests: number; limits: GeminiLimits; exhaustedUntil: string | null; asideUntil: string | null }
/**
 * Modèles choisis seuls par l'api : `current`, le premier ni épuisé ni mis de côté (null : aucun) ;
 * `minute` : ses 60 dernières secondes ; `models` dans l'ordre d'emploi ; `dayResetsAt` : prochain minuit du Pacifique (ISO) ;
 * `error` : liste de Google indisponible (modèle du .env seul).
 */
export interface GeminiQuotaUsage {
  current: string | null;
  minute: { requests: number; tokens: number };
  dayResetsAt: string;
  models: GeminiModelDayUsage[];
  error: string | null;
}
/** Sauvegarde vers le NAS (service `sauvegarde`) : état vu par l'administrateur. */
export interface BackupStatus {
  lastSuccessAt: string | null;
  lastRun: { finishedAt: string; succeeded: boolean; message: string } | null;
  /** Une demande « Sauvegarder maintenant » attend le service (5 minutes au plus). */
  requested: boolean;
  /** Dernière tentative en échec, ou aucune réussie depuis 36 h ; `null` sinon. */
  alert: string | null;
}
export const getBackupStatus = () => apiFetch<BackupStatus>('/admin/backup');

/** Web Push (administrateur) : clé publique VAPID, et abonnement de l'appareil courant (forme de PushSubscription.toJSON()). */
export const getPushKey = () => apiFetch<{ publicKey: string }>('/push/key');
export const savePushSubscription = (sub: PushSubscriptionJSON) =>
  apiFetch<void>('/push/subscriptions', { method: 'POST', body: JSON.stringify(sub) });
export const deletePushSubscription = (endpoint: string) =>
  apiFetch<void>('/push/subscriptions', { method: 'DELETE', body: JSON.stringify({ endpoint }) });
export const requestBackup = () => apiFetch<void>('/admin/backup/request', { method: 'POST' });

export const getGeminiQuota = () => apiFetch<GeminiQuotaUsage>('/admin/gemini-quota');
export const putGeminiQuota = (model: string, limits: GeminiLimits) =>
  apiFetch<GeminiQuotaUsage>('/admin/gemini-quota', { method: 'PUT', body: JSON.stringify({ model, ...limits }) });

/** Membre de la cave courante ; `pending` = invitation pas encore rattachée à un compte. */
export interface MemberView { id: string; email: string; displayName: string | null; role: CaveRole; pending: boolean }
export const getMembers = () => apiFetch<MemberView[]>('/caves/current/members');
export const inviteMember = (email: string) =>
  apiFetch<MemberView>('/caves/current/members', { method: 'POST', body: JSON.stringify({ email }) });
export const removeMember = (id: string) => apiFetch<void>(`/caves/current/members/${id}`, { method: 'DELETE' });
export const renameCave = (name: string) =>
  apiFetch<{ id: string; name: string }>('/caves/current', { method: 'PATCH', body: JSON.stringify({ name }) });

export type WineColor = 'ROUGE' | 'BLANC' | 'ROSE' | 'PETILLANT';
export interface ExtractedField<T> { value: T | null; confidence: number }
export interface WineExtraction {
  producer: ExtractedField<string>; cuvee: ExtractedField<string>; appellation: ExtractedField<string>;
  vintage: ExtractedField<number>; color: ExtractedField<WineColor>; formatCl: ExtractedField<number>;
  bottlesPerCase: ExtractedField<number>; globalConfidence: number;
}
export interface PhotoDto { id: string; status: 'PENDING' | 'PROCESSING' | 'DONE' | 'FAILED'; rawExtraction?: unknown; extraction?: WineExtraction | null; errorMessage?: string | null; createdAt: string; requestedQuantity?: number | null;
  /** « À confirmer » : apogée estimée d'après la lecture (null : appellation non reconnue, sans millésime ou sans garde). */
  apogee?: Apogee | null }
export interface WineDraft { producer: string; cuvee?: string | null; appellationRaw: string; vintage?: number | null; color: WineColor; formatCl: number }
/** Emplacement saisi : une zone de la cave (null = « Sans zone ») et deux champs texte facultatifs (au moins un renseigné côté api). */
export interface LocationInput { zoneId: string | null; casier: string | null; position: string | null }
/**
 * Emplacement de la cave (`GET /locations`), trié par libellé ; `zone` : nom
 * actuel de sa zone ; `lastUsed` : celui de la dernière entrée rangée (un au plus).
 */
export interface Location extends LocationInput { id: string; zone: string | null; label: string; lastUsed: boolean }
/** Un endroit où se trouve un vin : un emplacement, ou « Sans emplacement » (id null) ; `zoneId` : sa zone (indication, photo). */
/** `casier` : tel qu'enregistré (« C15 », la case sur le plan) ; absent d'une api d'avant la 2.27. */
export interface Place { id: string | null; label: string; quantity: number; zoneId?: string | null; casier?: string | null }
export const getLocations = () => apiFetch<Location[]>('/locations');

/**
 * Zone de la cave (« Ma cave › Réglages »), dans l'ordre d'affichage ; la photo se lit à `zonePhotoUrl(id)`.
 * `marker` : son repère, sur un des plans (fractions de la largeur et de la hauteur de ce plan).
 */
export interface Zone {
  id: string; name: string; indication: string | null; hasPhoto: boolean; sortOrder: number; marker: { planId: string; x: number; y: number } | null;
  /** Température de la zone en °C (entier de -5 à 30), null sans température ; absente d'une api d'avant la 2.44. */
  temperatureC?: number | null;
  /** Grille de cases (codes C1…C48 rangée par rangée), null sans grille. */
  grid: { rows: number; cols: number } | null;
  /** Lettre des codes des cases (« C »), null sans grille ou pour une zone à grille d'avant la 2.27 (codes lus avec « A ») ; absent d'une api d'avant la 2.27. */
  cellPrefix?: string | null;
  /** Noms d'affichage des cases ({ « C15 »: « Champagnes » }) ; absent d'une api d'avant la 2.24. */
  cellNames?: Record<string, string>;
  /** Positions des cases sur le plan du repère ({ « C15 »: [x0, y0, x1, y1] } en fractions de l'image) ; absent d'une api d'avant la 2.27. */
  cellBoxes?: Record<string, [number, number, number, number]>;
}
export const getZones = () => apiFetch<Zone[]>('/caves/current/zones');
export const createZone = (input: { name: string; indication?: string | null; temperatureC?: number | null }) =>
  apiFetch<Zone>('/caves/current/zones', { method: 'POST', body: JSON.stringify(input) });
/** `cellNames`, `cellBoxes` : remplacement complet des noms et des positions des cases (codes de la grille). */
export const updateZone = (id: string, patch: {
  name?: string; indication?: string | null; temperatureC?: number | null; grid?: { rows: number; cols: number } | null; cellNames?: Record<string, string>; cellPrefix?: string;
  cellBoxes?: Record<string, [number, number, number, number]>;
}) =>
  apiFetch<Zone>(`/caves/current/zones/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
/** Bouteilles en stock par case (valeur de « casier », en majuscules) dans la zone. */
export const getZoneCells = (zoneId: string) => apiFetch<{ casier: string; quantity: number }[]>(`/caves/current/zones/${zoneId}/cells`);
/**
 * Supprime la zone, ou l'archive si elle a servi (`archived: true`) ; les bouteilles qui y étaient
 * rangées passent sans zone (même casier, même position) : `unplaced` dit combien.
 */
export const deleteZone = (id: string) => apiFetch<{ archived: boolean; unplaced: number }>(`/caves/current/zones/${id}`, { method: 'DELETE' });
/** Nouvel ordre d'affichage (les zones absentes de la liste suivent dans leur ordre). */
export const reorderZones = (ids: string[]) =>
  apiFetch<Zone[]>('/caves/current/zones/order', { method: 'POST', body: JSON.stringify({ ids }) });
export function uploadZonePhoto(id: string, file: File | Blob) {
  const form = new FormData();
  form.append('file', file, 'zone.jpg');
  return apiFetch<Zone>(`/caves/current/zones/${id}/photo`, { method: 'PUT', body: form });
}
export const removeZonePhoto = (id: string) => apiFetch<Zone>(`/caves/current/zones/${id}/photo`, { method: 'DELETE' });
/** Zone proposée par l'analyse du plan : `box` = [x0, y0, x1, y1] en fractions de l'image. */
/** Case repérée sur la photo : cadre en fractions, rangée et colonne (0 = haut, gauche), nom dans la grille (« B3 ») ; null si indéterminé. */
export interface DetectedCell { box: [number, number, number, number]; row: number | null; col: number | null; name: string | null }
/**
 * Proposition de zone. `cellCount` et `cells` (cases repérées) : absents des propositions d'avant la 2.23 ;
 * `cellPrefix` : lettre des codes de ses cases (null au-delà de Z), absente des propositions d'avant la 2.27.
 */
export interface PlanSuggestion {
  id: string; kind: 'CASIER' | 'ETAGERE' | 'AUTRE'; name: string; box: [number, number, number, number]; rows: number; cols: number;
  cellCount?: number; cells?: DetectedCell[]; cellPrefix?: string | null;
}
/**
 * Détail de l'analyse (`since` = date de la demande : envoi, remplacement ou relance ; dates ISO) :
 * en attente, son avancement ; en échec, sa raison ; null sinon (NONE, DONE).
 */
export type PlanAnalysisInfo =
  | {
    since: string; attempt: number; maxAttempts: number; nextAttemptAt: string | null; waiting: 'QUEUED' | 'RUNNING' | 'GEMINI_PAUSE' | 'QUOTA' | 'BUDGET' | 'RETRY'; pauseUntil: string | null;
    /** QUOTA seulement : limite atteinte et texte à afficher (heure de reprise comprise). */
    quotaKind?: 'MINUTE' | 'TOKENS' | 'JOUR' | 'GOOGLE'; message?: string;
  }
  | { since: string; failedReason: 'GEMINI' | 'REFUS' | 'BUDGET' | 'IMAGE' | 'ILLISIBLE' | 'ERREUR' }
  | null;
/**
 * Plan de la cave : nom, taille en pixels (mise en page avant chargement), date du dernier envoi (ISO),
 * état de l'analyse de sa photo, son détail et zones proposées en attente.
 */
export interface CavePlan {
  id: string; name: string; width: number; height: number; updatedAt: string;
  analysis: 'NONE' | 'PENDING' | 'DONE' | 'FAILED'; suggestions: PlanSuggestion[]; analysisInfo: PlanAnalysisInfo;
}
/**
 * Repère d'une zone sur un plan ; `number` : son rang sur ce plan. `cellBoxes` et `cellNames` : positions et noms
 * des cases de la zone sur ce plan ({} sans case) ; absents d'une api d'avant la 2.27.
 */
export interface PlanMarker {
  zoneId: string; planId: string; name: string; number: number; x: number; y: number;
  cellBoxes?: Record<string, [number, number, number, number]>; cellNames?: Record<string, string>;
}
/** Plans de la cave courante (ordre de création) et repères des zones ; lisibles par un membre. */
export const getPlans = () => apiFetch<{ plans: CavePlan[]; markers: PlanMarker[] }>('/caves/current/plans');
function planForm(file: File | Blob, name?: string) {
  const form = new FormData();
  if (name !== undefined) form.append('name', name);
  form.append('file', file, 'plan.jpg');
  return form;
}
export const createPlan = (name: string, file: File | Blob) =>
  apiFetch<CavePlan>('/caves/current/plans', { method: 'POST', body: planForm(file, name) });
export const renamePlan = (id: string, name: string) =>
  apiFetch<CavePlan>(`/caves/current/plans/${id}`, { method: 'PATCH', body: JSON.stringify({ name }) });
export const replacePlanImage = (id: string, file: File | Blob) =>
  apiFetch<CavePlan>(`/caves/current/plans/${id}/image`, { method: 'PUT', body: planForm(file) });
/** Relance l'analyse de la photo actuelle (propriétaire) : le plan, en attente ; 409 « Une analyse est déjà en cours ». */
export const relaunchAnalysis = (id: string) => apiFetch<CavePlan>(`/caves/current/plans/${id}/analysis`, { method: 'POST' });
/** Supprime le plan ; les zones et leurs bouteilles sont gardées. */
export const deletePlan = (id: string) => apiFetch<void>(`/caves/current/plans/${id}`, { method: 'DELETE' });
/** Crée la zone proposée (nom, grille), avec son repère au centre du cadre ; la proposition disparaît. */
/** `cellNames` : noms donnés aux cases repérées avant d'accepter. */
export const acceptSuggestion = (planId: string, sid: string, input: { name: string; rows: number; cols: number; cellNames?: Record<string, string>; cellPrefix?: string }) =>
  apiFetch<Zone>(`/caves/current/plans/${planId}/suggestions/${sid}/accept`, { method: 'POST', body: JSON.stringify(input) });
export const rejectSuggestion = (planId: string, sid: string) =>
  apiFetch<void>(`/caves/current/plans/${planId}/suggestions/${sid}`, { method: 'DELETE' });
export const setZoneMarker = (id: string, planId: string, x: number, y: number) =>
  apiFetch<Zone>(`/caves/current/zones/${id}/marker`, { method: 'PUT', body: JSON.stringify({ planId, x, y }) });
export const removeZoneMarker = (id: string) => apiFetch<Zone>(`/caves/current/zones/${id}/marker`, { method: 'DELETE' });
/** Adresse de l'image d'un plan ; `updatedAt` la fait relire après un remplacement. */
export const planImageUrl = (planId: string, updatedAt: string) => `/api/caves/plans/${planId}/image?v=${encodeURIComponent(updatedAt)}`;

/** Adresse de la photo d'une zone ; `version` force la relecture après un remplacement. */
export const zonePhotoUrl = (id: string, version?: number) => `/api/caves/zones/${id}/photo${version ? `?v=${version}` : ''}`;

/** `location` absent ou null : « Sans emplacement » ; sinon créé à la volée s'il n'existe pas. */
export interface CreateMovementInput { idempotencyKey: string; photoId?: string | null; wine: WineDraft; quantity: number; priceUnitCents?: number | null; note?: string | null; location?: LocationInput | null }
export interface MovementResult { movement: { id: string; delta: number; type: string; occurredAt: string }; wine: WineDraft & { id: string }; stock: number; created: boolean }
export interface PhotoEvent { status: PhotoDto['status']; extraction?: WineExtraction; errorMessage?: string | null }

/** `batchId` : lot de la rafale (uuid choisi au début de la prise), pour l'avancement « 6/8 photos traitées ». */
export function uploadPhoto(file: File | Blob, purpose: 'ENTRY' | 'EXIT' = 'ENTRY', quantity?: number, batchId?: string, ean?: string) {
  const form = new FormData();
  form.append('file', file, 'photo.jpg');
  form.append('purpose', purpose);
  if (quantity !== undefined) form.append('quantity', String(quantity));
  if (batchId) form.append('batchId', batchId);
  if (ean) form.append('ean', ean);
  return apiFetch<{ id: string; status: string; duplicate: boolean }>('/photos', { method: 'POST', body: form });
}
/** Vins de la cave qui portent ce code-barres, millésimes récents d'abord ; vide = code inconnu. */
export const getWinesByEan = (ean: string) => apiFetch<CaveRow[]>(`/wines/by-ean/${ean}`);
/** Contre-étiquette d'une fiche à confirmer : lue par Gemini ; `ean` décodé sur le téléphone, retenu sur la photo. */
export function readBackLabel(photoId: string, file: Blob, ean?: string) {
  const form = new FormData();
  form.append('file', file, 'verso.jpg');
  if (ean) form.append('ean', ean);
  return apiFetch<{ extraction: WineExtraction; ean: string | null }>(`/photos/${photoId}/back`, { method: 'POST', body: form });
}
export const getPhoto = (id: string) => apiFetch<PhotoDto>(`/photos/${id}`);

/** Photos stockées qui attendent encore leur analyse, avec le motif du dernier report. */
export interface PhotoQueueStatus { waiting: number; oldestWaitingAt: string | null; lastReason: string | null; batches?: PhotoBatchProgress[] }
/** Lot de rafale encore en cours : photos traitées (lues ou en échec) sur le total reçu. */
export interface PhotoBatchProgress { batchId: string; done: number; total: number }
export const getPhotoQueueStatus = () => apiFetch<PhotoQueueStatus>('/photos/queue-status');
export const createMovement = (input: CreateMovementInput) =>
  apiFetch<MovementResult>('/movements', { method: 'POST', body: JSON.stringify(input) });

/**
 * Écran « À confirmer » : photos d'entrée sans mouvement et non écartées, par état.
 * `toConfirm` porte déjà l'extraction lue (`null` si illisible).
 */
export interface EntryInbox { toConfirm: PhotoDto[]; inProgress: PhotoDto[]; failed: PhotoDto[] }
export const getEntryInbox = () => apiFetch<EntryInbox>('/photos/entry-inbox');
/** Écarte une photo d'entrée restée sans mouvement (409 si elle a déjà servi). */
export const dismissPhoto = (id: string) => apiFetch<{ ok: true }>(`/photos/${id}/dismiss`, { method: 'POST' });
export type BulkResult = Array<{ ok: true; idempotencyKey: string; result: MovementResult } | { ok: false; idempotencyKey: string; error: string }>;
export const createMovementsBulk = (items: CreateMovementInput[]) =>
  apiFetch<BulkResult>('/movements/bulk', { method: 'POST', body: JSON.stringify(items) });

/** `MOVE` : une moitié d'un déplacement (−N à l'origine, +N à la destination), affichée « Déplacé ». */
export type MovementType = 'IN' | 'OUT' | 'ADJUST' | 'MOVE';
export interface MovementWithWine {
  id: string; delta: number; type: MovementType; occurredAt: string; note: string | null; reversesId: string | null;
  /** Emplacement du mouvement ; null = « Sans emplacement ». */
  locationId: string | null; locationLabel: string | null;
  wine: { id: string; producer: string; cuvee: string | null; appellationRaw: string; vintage: number | null };
}
export const getRecentMovements = (limit = 20) => apiFetch<MovementWithWine[]>(`/movements/recent?limit=${limit}`);
export const cancelMovement = (id: string, idempotencyKey: string) =>
  apiFetch<MovementResult>(`/movements/${id}/cancel`, { method: 'POST', body: JSON.stringify({ idempotencyKey }) });
export function exportUrl(filter: { color?: WineColor; region?: string; drinkSoon?: boolean } = {}) {
  const q = new URLSearchParams();
  if (filter.color) q.set('color', filter.color);
  if (filter.region) q.set('region', filter.region);
  if (filter.drinkSoon) q.set('drinkSoon', 'true');
  const s = q.toString();
  return `/api/export.xlsx${s ? `?${s}` : ''}`;
}

export type ApogeeConfidence = 'SAISIE' | 'MOYENNE' | 'FAIBLE';
export type ApogeeStatus = 'TROP_JEUNE' | 'A_BOIRE' | 'A_BOIRE_VITE' | 'PASSEE';
export type ApogeeReason = 'NON_MILLESIME' | 'APPELLATION_INCONNUE' | 'GARDE_INCONNUE';
export interface Apogee {
  min: number | null; max: number | null; confidence: ApogeeConfidence | null;
  status: ApogeeStatus | null; reason: ApogeeReason | null; source: 'MANUEL' | 'REGLE' | 'IA' | null;
}

export interface Rating { value: number; ratedAt: string; ratedBy: string | null }
export interface Pairing { status: 'PENDING' | 'DONE' | 'FAILED'; dishes: string[]; errorMessage: string | null; generatedAt: string | null }

export type ProducerProfileStatus = 'PENDING' | 'DONE' | 'UNKNOWN' | 'FAILED';
export type ProducerProfileSource = 'GEMINI' | 'MANUEL';
export type ProducerField = 'histoire' | 'terroir' | 'cepages' | 'style' | 'nez';
export type Tannin = 'LEGER' | 'MOYEN' | 'PUISSANT';
export type Country = 'FR' | 'AUTRE';
export interface WineTraits { status: string; tannin: Tannin | null; aromas: string[]; grapes: string[]; country: Country | null; region: string | null; manualFields: string[] }
export interface ProducerProfile {
  key: string; displayName: string; status: ProducerProfileStatus; description: string | null;
  /** Les cinq champs de la fiche ; `manualFields` : ceux corrigés à la main. */
  fields: Record<ProducerField, string | null>; manualFields: string[];
  source: ProducerProfileSource; errorMessage: string | null; generatedAt: string | null; updatedBy: string | null;
}

export interface CaveRow {
  id: string; producer: string; cuvee: string | null; appellationRaw: string; vintage: number | null;
  color: WineColor; formatCl: number; referencePhotoId: string | null; quantity: number;
  /** Ajout du vin à la cave (ISO) : tri « Ajouté récemment ». */
  createdAt?: string;
  /** Toujours fourni par la liste et la fiche ; absent des candidats de sortie. */
  apogee?: Apogee;
  rating?: Rating | null;
  /** Plat retenu : par `GET /cave?dish=`, ou par le classement d'un plat de la base (liste de la cave). */
  matchedDish?: string;
  /** Endroits du vin : liste de la cave et « à boire en priorité ». */
  places?: Place[];
  /** Fournis par la liste et la fiche ; absents des candidats de sortie. `region` : région publiée (manuelle, référentiel ou IA, d'après `regionSource`). */
  region?: string | null; regionSource?: 'MANUEL' | 'REFERENTIEL' | 'IA' | null; country?: Country | null; tannin?: Tannin | null; aromas?: string[]; producerKey?: string | null;
}
/** `location` : id d'emplacement, ou `none` pour « Sans emplacement ». */
export interface CaveFilter { q?: string; color?: WineColor; includeEmpty?: boolean; drinkSoon?: boolean; noApogee?: boolean; dish?: string; location?: string; aromas?: string[]; vintageMin?: number; vintageMax?: number; tannin?: Tannin; region?: string }
export function getCave(filter: CaveFilter) {
  const q = new URLSearchParams();
  if (filter.q) q.set('q', filter.q);
  if (filter.color) q.set('color', filter.color);
  if (filter.includeEmpty) q.set('includeEmpty', 'true');
  if (filter.drinkSoon) q.set('drinkSoon', 'true');
  if (filter.noApogee) q.set('noApogee', 'true');
  if (filter.dish) q.set('dish', filter.dish);
  if (filter.location) q.set('location', filter.location);
  for (const a of filter.aromas ?? []) q.append('aromas', a);
  if (filter.vintageMin != null) q.set('vintageMin', String(filter.vintageMin));
  if (filter.vintageMax != null) q.set('vintageMax', String(filter.vintageMax));
  if (filter.tannin) q.set('tannin', filter.tannin);
  if (filter.region) q.set('region', filter.region);
  const s = q.toString();
  return apiFetch<CaveRow[]>(`/cave${s ? `?${s}` : ''}`);
}

export interface WineDetail {
  wine: CaveRow & {
    pairing?: Pairing | null; producerKey: string | null; producerProfile?: ProducerProfile | null; traits?: WineTraits | null;
    /** Non nuls ⇔ la vignette vient d'une recherche web (afficher la source et « Revenir à ma photo »). */
    referencePhotoSource: string | null; referencePhotoSourceUrl: string | null;
  };
  movements: Array<{ id: string; delta: number; type: MovementType; occurredAt: string; note: string | null; reversesId: string | null; locationId?: string | null; locationLabel?: string | null }>;
  /** Date de la dernière sortie (consommation) non annulée, null sans sortie ; absente d'une api d'avant la 2.44. */
  lastOpenedAt?: string | null;
  /** Accords vécus du vin, le plus récent d'abord ; absents d'une api d'avant la 2.47. */
  tastedPairings?: TastedPairing[];
  /** Endroits du vin (quantités > 0), « Sans emplacement » en dernier. */
  locations?: Place[];
  /** Pré-sélection de la sortie (null = « Sans emplacement ») ; clé absente quand il ne reste rien. */
  exitDefault?: string | null;
  /** Propriétaire seulement : cote courante, null sans cote. Clé absente pour un membre. */
  quote?: Quote | null;
  /** Propriétaire seulement : un lien « Voir sur … » par site (recherche, ou page enregistrée sur ce site). Clé absente pour un membre. */
  searchLinks?: SearchLink[];
  /** Ancien lien unique (page iDealwine enregistrée, sinon leur recherche), gardé par l'api pour les clients en cache. */
  idealwineUrl?: string;
  /** Propriétaire seulement : lien enregistré sur une cote (null sans lien), pour pré-remplir le formulaire. Clé absente pour un membre. */
  savedUrl?: string | null;
}
export const getWine = (id: string) => apiFetch<WineDetail>(`/wines/${id}`);

/** Vin de la même cave que la modification doublerait (corps d'un 409 de `updateWine`). */
export interface WineDuplicate { id: string; producer: string; cuvee: string | null; vintage: number | null; quantity: number }
/** Modifier un vin ; `merge: true` confirme la fusion avec le doublon (réponse : id du vin gardé). */
export const updateWine = (id: string, body: WineDraft & { merge?: boolean }) =>
  apiFetch<{ id: string; merged?: true }>(`/wines/${id}`, { method: 'PUT', body: JSON.stringify(body) });

/** Site où consulter une cote ; `hint` : ce qu'il donne (« enchères »). */
export interface SearchLink { site: string; label: string; hint: string; url: string }

/** Cote saisie à la main ; `site` (« vivino ») et `source` (« Vivino ») : site déduit du lien (null sans lien) ; `cessionCents` : cote hors frais acheteur d'environ 16 % (cote / 1,16). */
export interface Quote {
  coteCents: number; nTransactions: number | null; /** « AAAA-MM-JJ » */ quotedOn: string; sourceUrl: string | null;
  site: string | null; source: string | null; enteredBy: string | null; cessionCents: number;
}
export interface CreateQuoteInput { coteCents: number; nTransactions: number | null; quotedOn: string; sourceUrl: string | null }
export const createQuote = (wineId: string, input: CreateQuoteInput) =>
  apiFetch<Quote>(`/wines/${wineId}/quotes`, { method: 'POST', body: JSON.stringify(input) });

/** Candidate trouvée par la recherche d'image : `imageUrl` sert toujours la miniature via l'api (jamais une adresse tierce directement). */
export interface ImageCandidate { id: string; source: string; sourceUrl: string; imageUrl: string }
export const searchWineImages = (wineId: string) =>
  apiFetch<{ candidates: ImageCandidate[] }>(`/wines/${wineId}/image-search`, { method: 'POST' });

export interface ReferenceImageResult { referencePhotoId: string; referencePhotoSource: string; referencePhotoSourceUrl: string }
export const chooseReferenceImage = (wineId: string, candidateId: string) =>
  apiFetch<ReferenceImageResult>(`/wines/${wineId}/reference-image`, { method: 'POST', body: JSON.stringify({ candidateId }) });

export interface RevertReferenceImageResult { referencePhotoId: string | null; referencePhotoSource: null; referencePhotoSourceUrl: null }
export const revertReferenceImage = (wineId: string) =>
  apiFetch<RevertReferenceImageResult>(`/wines/${wineId}/reference-image`, { method: 'DELETE' });

export const setRating = (wineId: string, rating: number) =>
  apiFetch<Rating>(`/wines/${wineId}/rating`, { method: 'PUT', body: JSON.stringify({ rating }) });
export const clearRating = (wineId: string) => apiFetch<null>(`/wines/${wineId}/rating`, { method: 'DELETE' });
/** Accord vécu : plat servi avec une bouteille et l'avis ; `dishId` : entrée de la base d'accords reconnue, sinon null. */
export interface TastedPairing { id: string; dish: string; dishId: string | null; good: boolean; createdAt: string }
export const addTastedPairing = (wineId: string, body: { dish: string; dishId: string | null; good: boolean }) =>
  apiFetch<TastedPairing>(`/wines/${wineId}/tasted-pairings`, { method: 'POST', body: JSON.stringify(body) });
export const deleteTastedPairing = (id: string) => apiFetch<null>(`/tasted-pairings/${id}`, { method: 'DELETE' });
/** Accord vécu sur une entrée de la base (le plus récent d'abord), avec l'appellation et la couleur du vin. */
export interface Tasted { wineId: string; dishId: string; good: boolean; appellation: string; color: WineColor }
/** Accords vécus de la cave sur des plats reconnus (bonus et malus du classement local). */
export const getTastedPairings = () => apiFetch<Tasted[]>('/tasted-pairings');

export const regeneratePairing = (wineId: string) => apiFetch<void>(`/wines/${wineId}/pairing/regenerate`, { method: 'POST' });

export const setWineTraits = (id: string, body: { tannin?: Tannin | null; aromas?: string[]; grapes?: string[]; country?: Country | null; region?: string | null }) =>
  apiFetch<WineTraits>(`/wines/${id}/traits`, { method: 'PUT', body: JSON.stringify(body) });

export interface ProducerPageWine { id: string; cuvee: string | null; vintage: number | null; color: WineColor; quantity: number; referencePhotoId: string | null }
export interface ProducerPage { profile: ProducerProfile | null; wines: ProducerPageWine[] }
export const getProducer = (key: string) => apiFetch<ProducerPage>(`/producers/${encodeURIComponent(key)}`);
export const setProducerField = (key: string, field: ProducerField, value: string) =>
  apiFetch<ProducerProfile>(`/producers/${encodeURIComponent(key)}/fields/${field}`, { method: 'PUT', body: JSON.stringify({ value }) });
export const regenerateProducer = (producerKey: string) =>
  apiFetch<void>(`/producers/${encodeURIComponent(producerKey)}/regenerate`, { method: 'POST' });

/** `locationId` : d'où sort la bouteille (null = « Sans emplacement ») ; absent, l'api choisit. */
export const createOut = (input: { idempotencyKey: string; wineId: string; quantity: number; photoId?: string | null; locationId?: string | null }) =>
  apiFetch<MovementResult>('/movements/out', { method: 'POST', body: JSON.stringify(input) });

export interface InventoryResult { movement: { id: string } | null; stock: number; delta: number; created: boolean }
/** Hausse : `locationId` (endroit existant) ou `location` (emplacement saisi, créé à la volée), l'un ou l'autre. */
export const postInventory = (wineId: string, input: { idempotencyKey: string; counted: number; locationId?: string | null; location?: LocationInput }) =>
  apiFetch<InventoryResult>(`/wines/${wineId}/inventory`, { method: 'POST', body: JSON.stringify(input) });

/** Déplacement de `quantity` bouteilles de `from` (null = « Sans emplacement ») vers `to`. */
export interface MoveInput { idempotencyKey: string; from: string | null; to: LocationInput; quantity: number }
export const moveWine = (wineId: string, input: MoveInput) =>
  apiFetch<{ locations: Place[] }>(`/wines/${wineId}/move`, { method: 'POST', body: JSON.stringify(input) });

export interface ExitRead { producer: string | null; cuvee: string | null; appellation: string | null; vintage: number | null }
export interface ExitCandidate { wine: Omit<CaveRow, 'quantity' | 'referencePhotoId'>; quantity: number; referencePhotoId: string | null; score: number }
export type ExitCandidatesResponse =
  | { status: 'PENDING' | 'PROCESSING' }
  | { status: 'FAILED'; errorMessage: string | null }
  | { status: 'DONE'; outcome: 'UNIQUE' | 'SEVERAL' | 'NONE'; read: ExitRead; candidates: ExitCandidate[] };
export const getExitCandidates = (photoId: string) => apiFetch<ExitCandidatesResponse>(`/photos/${photoId}/exit-candidates`);

export const setApogee = (wineId: string, input: { min: number; max: number }) =>
  apiFetch<Apogee>(`/wines/${wineId}/apogee`, { method: 'PUT', body: JSON.stringify(input) });
export const clearApogee = (wineId: string) => apiFetch<Apogee>(`/wines/${wineId}/apogee`, { method: 'DELETE' });

export type VintageQualityLevel = 'GRAND' | 'MOYEN' | 'FAIBLE';
export interface VintageQualityRow { region: string; year: number; quality: VintageQualityLevel }
export const getVintages = () => apiFetch<{ regions: string[]; qualities: VintageQualityRow[] }>('/admin/vintages');
export const putVintage = (row: VintageQualityRow) =>
  apiFetch<VintageQualityRow>('/admin/vintages', { method: 'PUT', body: JSON.stringify(row) });
/** La région peut porter un accent ou un tiret (« Rhône », « Languedoc-Roussillon ») : elle est encodée dans l'adresse. */
export const deleteVintage = (region: string, year: number) =>
  apiFetch<void>(`/admin/vintages/${encodeURIComponent(region)}/${year}`, { method: 'DELETE' });

export interface GuardAppellation {
  id: string; canonicalName: string; region: string | null; guardMinYears: number | null; guardMaxYears: number | null;
  overrides: Array<{ id: string; color: WineColor | null; min: number; max: number }>;
}
export const searchGuards = (q: string) => apiFetch<GuardAppellation[]>(`/admin/guards?q=${encodeURIComponent(q)}`);
export const putGuard = (input: { appellationId: string; color: WineColor | null; min: number; max: number }) =>
  apiFetch<{ id: string; color: WineColor | null; min: number; max: number }>('/admin/guards', { method: 'PUT', body: JSON.stringify(input) });
export const deleteGuard = (id: string) => apiFetch<void>(`/admin/guards/${id}`, { method: 'DELETE' });

export type ReadField = 'producer' | 'cuvee' | 'appellationRaw' | 'vintage' | 'color' | 'formatCl';
export interface ReadingQuality {
  days: number; entries: number; rate: number | null;
  fields: Array<{ field: ReadField; corrected: number; rate: number | null }>;
}
export const getReadingQuality = () => apiFetch<ReadingQuality>('/admin/reading-quality');

export interface StatsShare { key: string; bottles: number; share: number }
export interface StatsRankedWine { id: string; producer: string; cuvee: string | null; vintage: number | null; value: number }
/**
 * Pour un membre en lecture seule, l'api omet `pricedReferences`,
 * `purchaseValueCents`, `mostExpensive` et les quatre clés de la cote : clés
 * absentes, pas seulement nulles.
 */
export interface Stats {
  bottles: number; references: number; pricedReferences?: number; purchaseValueCents?: number | null;
  /** Somme cote × stock des vins en stock cotés ; null si aucun. */
  quotedValueCents?: number | null; cessionValueCents?: number | null;
  /** Vins en stock cotés, sur les vins en stock. */
  quotedReferences?: number; quotableReferences?: number;
  byColor: StatsShare[]; byRegion: StatsShare[]; /** Par millésime croissant, « Non millésimé » en dernier. */ byYear: StatsShare[]; byApogee: StatsShare[];
  /** Rouges par tanin (part sur les rouges), vide sans rouge ; arômes par bouteille (part sur toutes, un vin compte pour chacun). */
  byTannin?: StatsShare[]; byAroma?: StatsShare[];
  months: Array<{ month: string; in: number; out: number }>;
  drinkRate: number; yearsLeft: number | null;
  mostDrunk: StatsRankedWine[]; topProducers: Array<{ producer: string; bottles: number }>; mostExpensive?: StatsRankedWine[];
  bestRated: StatsRankedWine[];
}
export const getStats = () => apiFetch<Stats>('/stats');
/** Mesure d'un capteur de Home Assistant (cave principale), avec sa plage idéale. */
export interface ClimateReading { value: number; unit: string; updatedAt: string; min: number; max: number; inRange: boolean }
export interface Climate { temperature: ClimateReading | null; humidity: ClimateReading | null }
export const getClimate = () => apiFetch<Climate>('/climate');

/** « Accords vins » : un vin de la cave proposé pour le plat. */
export interface AccordPick {
  wineId: string; producer: string; cuvee: string | null; appellation: string; vintage: number | null; color: WineColor;
  quantity: number; place: string | null; apogee: Apogee; score: number; reason: string;
}
/** `wineCount` : vins en stock (0 = cave vide) ; `ideal` : style idéal décrit par l'IA. */
export interface AccordsResult { dish: string; wineCount: number; understood: string[]; ideal: string | null; picks: AccordPick[] }
export const postAccords = (dish: string) => apiFetch<AccordsResult>('/accords', { method: 'POST', body: JSON.stringify({ dish }) });

/** Suggestions d'appellations du référentiel (`similarity` ≥ 0,5 = reconnue). */
export interface AppellationSuggestion { name: string; region: string | null; similarity: number }
export const getAppellations = (q: string) => apiFetch<AppellationSuggestion[]>(`/appellations?q=${encodeURIComponent(q)}`);
