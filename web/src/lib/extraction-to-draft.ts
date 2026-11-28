import type { WineDraft, WineExtraction } from './api-client';

export function extractionToDraft(e: WineExtraction) {
  const draft: WineDraft = {
    producer: e.producer.value ?? '',
    cuvee: e.cuvee.value ?? '',
    appellationRaw: e.appellation.value ?? '',
    vintage: e.vintage.value,
    color: e.color.value ?? 'ROUGE',
    formatCl: e.formatCl.value ?? 75,
  };
  const confidences: Record<keyof WineDraft, number> = {
    producer: e.producer.confidence, cuvee: e.cuvee.confidence, appellationRaw: e.appellation.confidence,
    vintage: e.vintage.confidence, color: e.color.confidence, formatCl: e.formatCl.confidence,
  };
  return { draft, confidences, detectedQuantity: e.bottlesPerCase.value };
}

/**
 * Quantité proposée à la confirmation : le nombre choisi à la prise de vue,
 * sauf s'il vaut 1 (le défaut du sélecteur) et que le carton en indique un autre.
 */
export function initialQuantity(requested: number | null, detected: number | null): number {
  return requested && requested !== 1 ? requested : (detected ?? requested ?? 1);
}

/** Seuil sous lequel une valeur lue reste à vérifier (même seuil que le badge de confiance). */
const SURE = 0.7;
const LABEL: Record<keyof WineDraft, string> = {
  producer: 'producteur', cuvee: 'cuvée', appellationRaw: 'appellation', vintage: 'millésime', color: 'couleur', formatCl: 'format',
};

/**
 * Lecture de la contre-étiquette fusionnée dans une fiche à confirmer : un champ
 * vide ou peu sûr prend la valeur du verso si elle est plus sûre ; un champ sûr
 * ou corrigé à la main (`touched`) ne bouge pas. `filled` : les champs
 * complétés, pour le dire.
 */
export function mergeBackReading(draft: WineDraft, confidences: Partial<Record<keyof WineDraft, number>>, back: WineExtraction, touched: readonly (keyof WineDraft)[] = []) {
  const read = extractionToDraft(back);
  const next = { ...draft };
  const conf = { ...confidences };
  const filled: string[] = [];
  for (const key of Object.keys(LABEL) as Array<keyof WineDraft>) {
    const value = read.draft[key];
    const backConf = read.confidences[key];
    const current = draft[key];
    const empty = current === null || current === undefined || current === '';
    if (touched.includes(key) || value === null || value === '' || backConf <= (conf[key] ?? 0) || (!empty && (conf[key] ?? 0) >= SURE)) continue;
    (next as Record<string, unknown>)[key] = value;
    conf[key] = backConf;
    filled.push(LABEL[key]);
  }
  return { draft: next, confidences: conf, filled };
}
