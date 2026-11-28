import { z } from 'zod';

// `docker compose` hands the whole `.env` to the api and the worker, and `.env.example`
// ships the optional secrets as empty strings. An empty string is "not set", not an
// invalid value: without this the schema would reject it and the container would
// crash-loop on boot.
const emptyToUndefined = <T extends z.ZodTypeAny>(s: T) => z.preprocess((v) => (v === '' ? undefined : v), s);

/**
 * Modèles Gemini légers seulement (Flash, Lite) : les coûts et le budget sont
 * calculés au tarif Flash, et djkix n'emploie pas les modèles Pro. Nom fait de
 * lettres, chiffres, points et tirets seulement (il part dans une adresse de Google).
 */
export const isLightModel = (model: string): boolean => /^[a-z0-9.-]+$/i.test(model) && /flash|lite|light/i.test(model) && !/pro/i.test(model);
const lightModel = z.string().refine(isLightModel, { message: 'seuls les modèles Gemini Flash ou Lite sont acceptés' });

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  // Nombre de proxys de confiance devant l'api (`trust proxy` d'Express) :
  // Nginx Proxy Manager puis le nginx du conteneur web, soit 2. Trop bas, tous
  // les visiteurs partagent l'adresse du conteneur web (limiteur de débit
  // commun) ; trop haut, un client peut choisir son adresse via X-Forwarded-For.
  TRUST_PROXY_HOPS: emptyToUndefined(z.coerce.number().int().min(0).max(10).default(2)),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url().default('redis://localhost:6379'),
  SESSION_SECRET: z.string().min(32),
  WEB_ORIGIN: z.string().url().default('http://localhost:5173'),
  GOOGLE_CLIENT_ID: z.string().default(''),
  GOOGLE_CLIENT_SECRET: z.string().default(''),
  GOOGLE_CALLBACK_URL: z.string().url().default('http://localhost:3000/api/auth/google/callback'),
  GEMINI_API_KEY: z.string().default(''),
  // Valeur de départ : l'Administration choisit ensuite le modèle (réglage `gemini_model`).
  // GEMINI_PLAN_MODEL, retirée en 2.19, est simplement ignorée (clés inconnues écartées).
  GEMINI_MODEL: lightModel.default('gemini-3.8-flash'),
  GEMINI_MONTHLY_CAP_CENTS: z.coerce.number().int().default(500),
  // Journal des appels Gemini : purgé chaque jour au-delà de cette durée (92 jours au moins : l'Administration en lit 90).
  GEMINI_JOURNAL_RETENTION_DAYS: z.coerce.number().int().min(92).default(365),
  // Délai d'un essai Gemini (lecture d'étiquette, accords d'un plat, recherche d'image) avant de passer au modèle suivant.
  GEMINI_ATTEMPT_TIMEOUT_MS: z.coerce.number().int().min(1000).default(45_000),
  PHOTO_STORAGE_DIR: z.string().default('./data/photos'),
  BREAK_GLASS_EMAIL: emptyToUndefined(z.string().email().optional()),
  BREAK_GLASS_PASSWORD: emptyToUndefined(z.string().min(12).optional()),
  // Toute adresse Google peut s'inscrire, mais attend la validation d'un
  // administrateur (sauf invitation). ADMIN_EMAILS est la seule façon de
  // désigner un administrateur sans passer par /admin. Adresses séparées par
  // des virgules.
  ADMIN_EMAILS: z.string().default(''),
  // Web Push (nouvelles inscriptions) : clés générées au premier démarrage et
  // gardées en base ; ces variables, facultatives, les imposent (les deux clés ensemble).
  VAPID_PUBLIC_KEY: emptyToUndefined(z.string().optional()),
  VAPID_PRIVATE_KEY: emptyToUndefined(z.string().optional()),
  // Contact transmis aux services push : par défaut WEB_ORIGIN s'il est en https, sinon mailto:admin@example.com.
  VAPID_SUBJECT: emptyToUndefined(z.string().regex(/^(mailto:|https:\/\/)/, 'mailto:… ou https://…').optional()),
  // Climat de la cave (Home Assistant) : adresse, jeton d'accès longue durée et identifiants des capteurs
  // (sensor.…). Sans adresse, jeton ou capteur, la fonction est éteinte. Plages idéales réglables.
  HA_URL: emptyToUndefined(z.string().url().optional()),
  HA_TOKEN: emptyToUndefined(z.string().min(1).optional()),
  HA_TEMPERATURE_ENTITY: emptyToUndefined(z.string().regex(/^sensor\.[a-z0-9_]+$/).optional()),
  HA_HUMIDITY_ENTITY: emptyToUndefined(z.string().regex(/^sensor\.[a-z0-9_]+$/).optional()),
  CAVE_TEMPERATURE_MIN: emptyToUndefined(z.coerce.number().default(10)),
  CAVE_TEMPERATURE_MAX: emptyToUndefined(z.coerce.number().default(16)),
  CAVE_HUMIDITY_MIN: emptyToUndefined(z.coerce.number().default(60)),
  CAVE_HUMIDITY_MAX: emptyToUndefined(z.coerce.number().default(80)),
});

export type Env = z.infer<typeof schema>;

export function parseEnv(source: NodeJS.ProcessEnv): Env {
  return schema.parse(source);
}

let cached: Env | undefined;

export function loadEnv(): Env {
  cached ??= parseEnv(process.env);
  return cached;
}
