import { ConflictException, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { GeminiPausedError } from '../vision/gemini-pause';
import { BackLabelService } from './back-label.service';
import { CaveBudgetShareExceededError } from './vision-budget.service';

const extraction = {
  producer: { value: null, confidence: 0 }, cuvee: { value: null, confidence: 0 }, appellation: { value: 'Bandol', confidence: 0.9 },
  vintage: { value: 2019, confidence: 0.95 }, color: { value: 'ROUGE', confidence: 0.9 }, formatCl: { value: 75, confidence: 0.9 },
  degree: { value: 14, confidence: 0.9 }, countryRegion: { value: null, confidence: 0 }, bottlesPerCase: { value: null, confidence: 0 },
  globalConfidence: 0.8, labelBox: null,
};

function setup(photo: unknown = { id: 'p1', ean: null, costCents: 2, movements: [] }, after: unknown = { movements: [] }) {
  const prisma = { photo: { findFirst: jest.fn(async () => photo), update: jest.fn(async () => after) }, wine: { updateMany: jest.fn(async () => ({ count: 1 })) } };
  const normalization = { normalize: jest.fn(async () => ({ buffer: Buffer.from('jpg'), width: 10, height: 10 })) };
  const vision = { extractWineLabel: jest.fn(async () => ({ extraction, raw: {}, model: 'm', latencyMs: 1, costCents: 3 })) };
  const budget = { assertUnderCap: jest.fn(async () => undefined), assertCaveUnderShare: jest.fn(async () => undefined) };
  const service = new BackLabelService(prisma as never, normalization as never, vision as never, budget as never);
  return { service, prisma, vision, budget };
}

it('lit le verso, retient le code-barres et ajoute le coût à la photo', async () => {
  const { service, prisma, vision } = setup();
  const r = await service.read('c1', 'p1', Buffer.from('x'), '3760123456784');
  expect(r).toEqual({ extraction, ean: '3760123456784' });
  expect(vision.extractWineLabel).toHaveBeenCalledWith(expect.any(Buffer), 'image/jpeg', 'ENTRY');
  expect(prisma.photo.findFirst).toHaveBeenCalledWith(expect.objectContaining({ where: { id: 'p1', caveId: 'c1', purpose: 'ENTRY', dismissedAt: null } }));
  expect(prisma.photo.update).toHaveBeenCalledWith(expect.objectContaining({ where: { id: 'p1' }, data: { costCents: { increment: 3 }, ean: '3760123456784' } }));
  expect(prisma.wine.updateMany).not.toHaveBeenCalled();
});

it('ne remplace pas un code-barres déjà retenu', async () => {
  const { service, prisma } = setup({ id: 'p1', ean: '96385074', costCents: null, movements: [] });
  expect((await service.read('c1', 'p1', Buffer.from('x'), '3760123456784')).ean).toBe('96385074');
  expect(prisma.photo.update).toHaveBeenCalledWith(expect.objectContaining({ where: { id: 'p1' }, data: { costCents: { increment: 3 } } }));
});

it('photo inconnue de la cave : 404 ; déjà entrée en stock : 409', async () => {
  await expect(setup(null).service.read('c1', 'p1', Buffer.from('x'), null)).rejects.toBeInstanceOf(NotFoundException);
  await expect(setup({ id: 'p1', ean: null, costCents: 0, movements: [{ id: 'm' }] }).service.read('c1', 'p1', Buffer.from('x'), null)).rejects.toBeInstanceOf(ConflictException);
});

it('Gemini en pause ou part de la cave atteinte : 503 au message lisible, rien n’est écrit', async () => {
  const paused = setup();
  paused.vision.extractWineLabel.mockRejectedValue(new GeminiPausedError(new Date(Date.now() + 60_000), 'quota'));
  await expect(paused.service.read('c1', 'p1', Buffer.from('x'), null)).rejects.toBeInstanceOf(ServiceUnavailableException);
  expect(paused.prisma.photo.update).not.toHaveBeenCalled();
  const share = setup();
  share.budget.assertCaveUnderShare.mockRejectedValue(new CaveBudgetShareExceededError());
  await expect(share.service.read('c1', 'p1', Buffer.from('x'), null)).rejects.toThrow(/Part mensuelle/);
});

it('vin validé pendant la lecture : le code-barres va quand même au vin, s’il n’en a pas', async () => {
  const { service, prisma } = setup(undefined, { movements: [{ wineId: 'w1' }] });
  await service.read('c1', 'p1', Buffer.from('x'), '3760123456784');
  expect(prisma.wine.updateMany).toHaveBeenCalledWith({ where: { id: 'w1', ean: null }, data: { ean: '3760123456784' } });
});
