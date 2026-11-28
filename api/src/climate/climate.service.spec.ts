import { ClimateService, ClimateConfig } from './climate.service';

const config: ClimateConfig = {
  url: 'http://ha.local:8123', token: 'jeton', temperatureEntity: 'sensor.cave_temperature', humidityEntity: 'sensor.cave_humidite',
  temperature: { min: 10, max: 16 }, humidity: { min: 60, max: 80 },
};
const state = (value: string, unit: string) => ({ ok: true, json: async () => ({ state: value, attributes: { unit_of_measurement: unit }, last_updated: '2026-11-28T10:00:00Z' }) });

function setup(cfg: ClimateConfig | null = config, main: string | null = 'c1') {
  const fetch = jest.fn(async (url: string) => (url.endsWith('cave_temperature') ? state('13.4', '°C') : state('84', '%')));
  const service = new ClimateService(cfg, async () => main, fetch as never, () => 1_000);
  return { service, fetch };
}

it('lit la température et l’humidité de la cave principale, avec le jeton, et signale une valeur hors plage', async () => {
  const { service, fetch } = setup();
  expect(await service.get('c1')).toEqual({
    temperature: { value: 13.4, unit: '°C', updatedAt: '2026-11-28T10:00:00Z', min: 10, max: 16, inRange: true },
    humidity: { value: 84, unit: '%', updatedAt: '2026-11-28T10:00:00Z', min: 60, max: 80, inRange: false },
  });
  expect(fetch).toHaveBeenCalledWith('http://ha.local:8123/api/states/sensor.cave_temperature', expect.objectContaining({ headers: { Authorization: 'Bearer jeton' } }));
});

it('rien pour une autre cave, ni sans configuration', async () => {
  expect(await setup().service.get('c2')).toEqual({ temperature: null, humidity: null });
  const off = setup(null);
  expect(await off.service.get('c1')).toEqual({ temperature: null, humidity: null });
  expect(off.fetch).not.toHaveBeenCalled();
});

it('capteur indisponible ou en panne : ce capteur vaut null, l’autre reste', async () => {
  const { service, fetch } = setup();
  fetch.mockImplementation(async (url: string) => (url.endsWith('cave_temperature') ? state('unavailable', '°C') : Promise.reject(new Error('réseau'))) as never);
  expect(await service.get('c1')).toEqual({ temperature: null, humidity: null });
});

it('garde la lecture une minute', async () => {
  let now = 1_000;
  const fetch = jest.fn(async () => state('13', '°C'));
  const service = new ClimateService({ ...config, humidityEntity: null }, async () => 'c1', fetch as never, () => now);
  await service.get('c1');
  now += 30_000;
  await service.get('c1');
  expect(fetch).toHaveBeenCalledTimes(1);
  now += 31_000;
  await service.get('c1');
  expect(fetch).toHaveBeenCalledTimes(2);
});
