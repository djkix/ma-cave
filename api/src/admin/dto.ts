import { z } from 'zod';
import { isStableModel } from '../vision/gemini-model.service';

export const updateAdminUserSchema = z
  .object({
    status: z.enum(['ACTIVE', 'BLOCKED']).optional(),
    isAdmin: z.boolean().optional(),
  })
  .refine((v) => v.status !== undefined || v.isAdmin !== undefined, {
    message: 'Fournir status ou isAdmin',
  });

/** Adresse autorisée d'avance par un administrateur (même règle que l'invitation d'un membre). */
export { addMemberSchema as authorizeEmailSchema } from '../caves/dto';

export type UpdateAdminUserInput = z.infer<typeof updateAdminUserSchema>;

const INVALID_SHARE = 'La part par cave doit être comprise entre 0 et 1';
const INVALID_INVITED_SHARE = 'La part des caves invitées doit être comprise entre 0 et 1';

const share = (message: string) =>
  z.number({ invalid_type_error: message, required_error: message }).min(0, { message }).max(1, { message });

/**
 * Parts du plafond mensuel (0 à 1 inclus) : par cave, et pour l'ensemble des
 * caves invitées. L'une ou l'autre, ou les deux.
 */
export const updateBudgetSchema = z
  .object(
    { caveShare: share(INVALID_SHARE).optional(), invitedShare: share(INVALID_INVITED_SHARE).optional() },
    { invalid_type_error: INVALID_SHARE, required_error: INVALID_SHARE },
  )
  .refine((b) => b.caveShare !== undefined || b.invitedShare !== undefined, { message: INVALID_SHARE });

const INVALID_MODEL = 'Seuls les modèles Gemini Flash ou Flash-Lite stables sont acceptés';

const INVALID_DAYS = 'La période doit être un nombre de jours entre 1 et 90';

/** `?days=` de la consommation Gemini : 1 à 90 jours, 7 si absent ; répété (tableau), refusé en français. */
export const geminiUsageDaysSchema = z
  .string({ invalid_type_error: INVALID_DAYS })
  .regex(/^\d+$/, { message: INVALID_DAYS })
  .transform(Number)
  .pipe(z.number().int().min(1, { message: INVALID_DAYS }).max(90, { message: INVALID_DAYS }))
  .optional()
  .transform((days) => days ?? 7);

const INVALID_LIMITS = 'Limites invalides : entiers positifs attendus';
const limit = z.number({ invalid_type_error: INVALID_LIMITS, required_error: INVALID_LIMITS }).int({ message: INVALID_LIMITS }).min(1, { message: INVALID_LIMITS });

/**
 * Limites de débit Gemini d'un modèle : requêtes par minute, jetons par minute,
 * requêtes par jour, entiers ≥ 1 ; `model` (Flash ou Flash-Lite stable, présent
 * dans la liste, vérifié à part) : par défaut le modèle en cours.
 */
export const updateGeminiQuotaSchema = z.object(
  {
    model: z.string({ invalid_type_error: INVALID_MODEL }).refine(isStableModel, { message: INVALID_MODEL }).optional(),
    rpm: limit,
    tpm: limit,
    rpd: limit,
  },
  { invalid_type_error: INVALID_LIMITS, required_error: INVALID_LIMITS },
);
