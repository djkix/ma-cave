/** Mesure d'un capteur de Home Assistant, avec la plage idéale et le verdict. */
export interface ClimateReading { value: number; unit: string; updatedAt: string; min: number; max: number; inRange: boolean }
export interface Climate { temperature: ClimateReading | null; humidity: ClimateReading | null }

export interface ClimateConfig {
  url: string; token: string; temperatureEntity: string | null; humidityEntity: string | null;
  temperature: { min: number; max: number }; humidity: { min: number; max: number };
}

type Fetch = (url: string, init: { headers: Record<string, string>; signal: AbortSignal }) => Promise<{ ok: boolean; json(): Promise<unknown> }>;

export const CLIMATE_CONFIG = Symbol('CLIMATE_CONFIG');
const NONE: Climate = { temperature: null, humidity: null };
const CACHE_MS = 60_000;
const TIMEOUT_MS = 4_000;

/**
 * Température et humidité de la cave, lues dans Home Assistant (API REST,
 * jeton d'accès longue durée du .env) pour la cave principale seulement : les
 * capteurs sont ceux de la maison de l'administrateur. Gardées une minute ; un
 * capteur absent, indisponible ou injoignable vaut null, sans erreur.
 */
export class ClimateService {
  private cache: { at: number; climate: Climate } | null = null;

  constructor(
    private readonly config: ClimateConfig | null,
    private readonly mainCaveId: () => Promise<string | null>,
    private readonly fetchFn: Fetch,
    private readonly now: () => number = Date.now,
  ) {}

  async get(caveId: string): Promise<Climate> {
    if (!this.config || caveId !== (await this.mainCaveId())) return NONE;
    if (this.cache && this.now() - this.cache.at < CACHE_MS) return this.cache.climate;
    const [temperature, humidity] = await Promise.all([
      this.read(this.config.temperatureEntity, this.config.temperature),
      this.read(this.config.humidityEntity, this.config.humidity),
    ]);
    const climate = { temperature, humidity };
    this.cache = { at: this.now(), climate };
    return climate;
  }

  private async read(entity: string | null, range: { min: number; max: number }): Promise<ClimateReading | null> {
    if (!entity || !this.config) return null;
    try {
      const res = await this.fetchFn(`${this.config.url.replace(/\/$/, '')}/api/states/${entity}`, {
        headers: { Authorization: `Bearer ${this.config.token}` }, signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) return null;
      const s = (await res.json()) as { state?: string; attributes?: { unit_of_measurement?: string }; last_updated?: string };
      const value = Number(s.state);
      if (s.state === undefined || s.state === '' || !Number.isFinite(value)) return null;
      return { value, unit: s.attributes?.unit_of_measurement ?? '', updatedAt: s.last_updated ?? '', ...range, inRange: value >= range.min && value <= range.max };
    } catch {
      return null;
    }
  }
}
