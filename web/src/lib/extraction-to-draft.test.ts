import { extractionToDraft, initialQuantity, mergeBackReading } from './extraction-to-draft';

const e = {
  producer: { value: 'Domaine Tempier', confidence: 0.98 }, cuvee: { value: null, confidence: 0 },
  appellation: { value: 'Bandol', confidence: 0.97 }, vintage: { value: 2019, confidence: 0.6 },
  color: { value: 'ROUGE' as const, confidence: 0.99 }, formatCl: { value: null, confidence: 0 },
  bottlesPerCase: { value: 6, confidence: 0.85 }, globalConfidence: 0.9,
};

it('builds an editable draft with defaults and per-field confidences', () => {
  const { draft, confidences, detectedQuantity } = extractionToDraft(e);
  expect(draft).toEqual({ producer: 'Domaine Tempier', cuvee: '', appellationRaw: 'Bandol', vintage: 2019, color: 'ROUGE', formatCl: 75 });
  expect(confidences.vintage).toBe(0.6);
  expect(confidences.formatCl).toBe(0);
  expect(detectedQuantity).toBe(6);
});

it('initialQuantity : le choix fait à la photo prime, sauf 1 (défaut) devant une quantité lue', () => {
  expect(initialQuantity(6, 2)).toBe(6);
  expect(initialQuantity(1, 6)).toBe(6);
  expect(initialQuantity(1, null)).toBe(1);
  expect(initialQuantity(null, 12)).toBe(12);
  expect(initialQuantity(null, null)).toBe(1);
});

describe('mergeBackReading', () => {
  const f = <T,>(value: T | null, confidence: number) => ({ value, confidence });
  const back = {
    producer: f('Domaine Tempier', 0.9), cuvee: f(null, 0), appellation: f('Bandol', 0.95), vintage: f(2019, 0.95),
    color: f('ROUGE' as const, 0.9), formatCl: f(75, 0.9), bottlesPerCase: f(null, 0), globalConfidence: 0.9,
  };
  it('complète les champs vides ou peu sûrs, garde les champs sûrs (corrections comprises)', () => {
    const draft = { producer: '', cuvee: 'La Tourtine', appellationRaw: 'Bandal', vintage: 2020, color: 'ROUGE' as const, formatCl: 75 };
    const confidences = { producer: 0, cuvee: 0.9, appellationRaw: 0.4, vintage: 0.95, color: 0.9, formatCl: 0.9 };
    const r = mergeBackReading(draft, confidences, back);
    expect(r.draft).toEqual({ ...draft, producer: 'Domaine Tempier', appellationRaw: 'Bandol' });
    expect(r.confidences.appellationRaw).toBe(0.95);
    expect(r.filled).toEqual(['producteur', 'appellation']);
  });
  it('rien de mieux sur le verso : rien ne change', () => {
    const draft = { producer: 'Tempier', cuvee: '', appellationRaw: 'Bandol', vintage: 2019, color: 'ROUGE' as const, formatCl: 75 };
    const confidences = { producer: 0.9, cuvee: 0, appellationRaw: 0.9, vintage: 0.9, color: 0.9, formatCl: 0.9 };
    expect(mergeBackReading(draft, confidences, back).filled).toEqual([]);
  });
  it('un champ corrigé à la main ne bouge pas, même peu sûr à la lecture', () => {
    const draft = { producer: 'Tempier', cuvee: '', appellationRaw: 'Bandol', vintage: 2019, color: 'ROUGE' as const, formatCl: 75 };
    const confidences = { producer: 0.3, cuvee: 0, appellationRaw: 0.4, vintage: 0.9, color: 0.9, formatCl: 0.9 };
    const r = mergeBackReading(draft, confidences, back, ['producer', 'appellationRaw']);
    expect(r.draft).toEqual(draft);
    expect(r.filled).toEqual([]);
  });
});
