import { ChangeEvent, useId, useRef, useState } from 'react';
import { readBackLabel, WineExtraction } from '../lib/api-client';
import { createDetector, isEan } from '../lib/barcode';
import { shrinkPhoto } from '../lib/shrink-photo';
import { Button } from './Button';
import { Icon } from './Icon';

/** Code-barres de la photo, lu sur le téléphone (sans Gemini) ; rien si illisible. */
async function decodeBarcode(file: Blob): Promise<string | undefined> {
  try {
    const detector = await createDetector();
    const codes = await detector.detect((await createImageBitmap(file)) as unknown as HTMLVideoElement);
    return codes.find((c) => isEan(c.rawValue))?.rawValue;
  } catch {
    return undefined;
  }
}

/**
 * « Ajouter le verso » d'une fiche à confirmer : la contre-étiquette est lue
 * (`onRead` fusionne ce qui manque et rend les champs complétés), son code-barres
 * retenu pour la prochaine entrée. Un échec n'empêche jamais de valider.
 */
export function BackLabelButton({ photoId, onRead }: { photoId: string; onRead: (extraction: WineExtraction) => string[] }) {
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      const ean = await decodeBarcode(file);
      const { extraction, ean: kept } = await readBackLabel(photoId, await shrinkPhoto(file), ean);
      const filled = onRead(extraction);
      const parts = [filled.length ? `${filled.join(', ')} ${filled.length > 1 ? 'complétés' : 'complété'}` : 'rien à compléter', kept ? `code-barres ${kept}` : null];
      setMessage(`Verso lu : ${parts.filter(Boolean).join(' · ')}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lecture du verso impossible');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="back-label">
      <input ref={input} id={id} className="capture__input" type="file" accept="image/*" capture="environment" onChange={onFile} aria-label="Photographier la contre-étiquette" />
      <Button variant="link" onClick={() => input.current?.click()} disabled={busy}>
        <Icon name="flip" />{busy ? 'Lecture du verso…' : 'Ajouter le verso'}
      </Button>
      {message && <p role="status" className="list__meta" style={{ margin: 0 }}>{message}</p>}
      {error && <p role="alert" className="text-error" style={{ margin: 0 }}>{error}</p>}
    </div>
  );
}
