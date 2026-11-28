import { useQuery } from '@tanstack/react-query';
import { useId } from 'react';
import { ClimateReading, getClimate } from '../lib/api-client';
import { Icon } from './Icon';

const NUMBER = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });

function Reading({ icon, label, r }: { icon: string; label: string; r: ClimateReading }) {
  const unit = r.unit || (icon === 'thermostat' ? '°C' : '%');
  return (
    <div className={`climate__reading${r.inRange ? '' : ' climate__reading--alert'}`}>
      <Icon name={icon} />
      <span className="climate__value num">{`${NUMBER.format(r.value)} ${unit}`}</span>
      <span className="list__meta">{label}</span>
      {!r.inRange && <span className="climate__alert">{`hors plage (${r.min}–${r.max} ${unit})`}</span>}
    </div>
  );
}

/**
 * Climat de la cave, mesuré par les capteurs de Home Assistant (cave principale,
 * configurés dans le .env) : en rouge hors de la plage idéale ; rien sans capteur.
 * Relu toutes les 5 minutes.
 */
export function ClimateCard() {
  const titleId = useId();
  const q = useQuery({ queryKey: ['climate'], queryFn: getClimate, refetchInterval: 5 * 60_000, retry: false });
  const c = q.data;
  if (!c || (!c.temperature && !c.humidity)) return null;
  return (
    <section className="card climate" aria-labelledby={titleId}>
      <p id={titleId} className="home-eyebrow">Climat de la cave</p>
      <div className="climate__row">
        {c.temperature && <Reading icon="thermostat" label="température" r={c.temperature} />}
        {c.humidity && <Reading icon="humidity_percentage" label="humidité" r={c.humidity} />}
      </div>
    </section>
  );
}
