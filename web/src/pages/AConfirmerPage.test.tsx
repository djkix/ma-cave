import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import * as api from '../lib/api-client';
import { AConfirmerPage } from './AConfirmerPage';

// Lecteur de code-barres simulé : jsdom n'a ni caméra ni WebAssembly.
const detect = vi.fn(async () => [] as Array<{ rawValue: string }>);
vi.mock('../lib/barcode', () => ({ createDetector: async () => ({ detect }), isEan: (c: string) => /^\d{8,14}$/.test(c) }));

beforeEach(() => {
  vi.spyOn(api, 'getAppellations').mockResolvedValue([]);
  vi.spyOn(api, 'getPhotoQueueStatus').mockResolvedValue({ waiting: 0, oldestWaitingAt: null, lastReason: null, batches: [] });
});
afterEach(() => vi.restoreAllMocks());

const ext = (producer: string, conf: number, qty: number | null): api.WineExtraction => ({
  producer: { value: producer, confidence: conf }, cuvee: { value: null, confidence: 0 }, appellation: { value: 'Bandol', confidence: conf },
  vintage: { value: 2019, confidence: conf }, color: { value: 'ROUGE', confidence: 1 }, formatCl: { value: 75, confidence: 1 },
  bottlesPerCase: { value: qty, confidence: 0.8 }, globalConfidence: conf,
});

const done = (id: string, extraction: api.WineExtraction): api.PhotoDto => ({ id, status: 'DONE', createdAt: '', extraction });

const okResult = (idempotencyKey: string): api.BulkResult[number] => ({
  ok: true, idempotencyKey,
  result: { movement: { id: 'm', delta: 12, type: 'IN', occurredAt: '' }, wine: { id: 'w', producer: 'Domaine Sûr', appellationRaw: 'Bandol', color: 'ROUGE', formatCl: 75 }, stock: 12, created: true },
});

function inbox(partial: Partial<api.EntryInbox>): api.EntryInbox {
  return { toConfirm: [], inProgress: [], failed: [], ...partial };
}

function renderPage() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const invalidate = vi.spyOn(qc, 'invalidateQueries');
  render(
    <QueryClientProvider client={qc}>
      <MemoryRouter><AConfirmerPage /></MemoryRouter>
    </QueryClientProvider>,
  );
  return { invalidate };
}

const section = async (name: RegExp) => {
  await userEvent.click(screen.getByRole('tab', { name }));
  return screen.getByRole('tabpanel');
};

it('montre les trois sections : à valider, en cours d’analyse, lecture impossible', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-done', ext('Domaine Sûr', 0.95, 12))],
    inProgress: [
      { id: 'p-wait', status: 'PENDING', createdAt: '' },
      { id: 'p-late', status: 'PROCESSING', createdAt: '', errorMessage: 'Analyse reportée : service saturé' },
    ],
    failed: [{ id: 'p-ko', status: 'FAILED', createdAt: '', errorMessage: 'Étiquette illisible' }],
  }));
  renderPage();
  expect(await screen.findByDisplayValue('Domaine Sûr')).toBeInTheDocument();
  expect(within(await section(/À valider/)).getAllByRole('article')).toHaveLength(1);
  const progress = await section(/En cours d’analyse/);
  expect(within(progress).getByText('Analyse en cours (environ 1 min)')).toBeInTheDocument();
  expect(within(progress).getByText('Analyse reportée : service saturé')).toBeInTheDocument();
  const failed = await section(/Lecture impossible/);
  expect(within(failed).getByText('Étiquette illisible')).toBeInTheDocument();
  expect(within(failed).getByRole('link', { name: /Saisir à la main/ })).toHaveAttribute('href', '/entree/p-ko');
  expect(within(failed).getByRole('button', { name: /Écarter/ })).toBeInTheDocument();
});

it('pré-remplit la quantité lue, sinon 1', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-12', ext('Domaine Sûr', 0.95, 12)), done('p-1', ext('Domaine Seul', 0.9, null))],
  }));
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
  renderPage();
  await screen.findAllByRole('article');
  await userEvent.click(screen.getByRole('button', { name: /Tout valider/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  const byPhoto = Object.fromEntries(bulk.mock.calls[0][0].map((i) => [i.photoId, i.quantity]));
  expect(byPhoto).toEqual({ 'p-12': 12, 'p-1': 1 });
});

it('valide une seule fiche et rafraîchit la liste, la cave et le journal', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-a', ext('Domaine A', 0.95, 6)), done('p-b', ext('Domaine B', 0.95, 12))],
  }));
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
  const { invalidate } = renderPage();
  await screen.findAllByRole('article');
  const card = screen.getAllByRole('article').find((a) => within(a).queryByDisplayValue('Domaine B'))!;
  await userEvent.click(within(card).getByRole('button', { name: /^Valider ce vin$/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  const items = bulk.mock.calls[0][0];
  expect(items).toHaveLength(1);
  expect(items[0].photoId).toBe('p-b');
  expect(items[0].quantity).toBe(12);
  await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1));
  expect(screen.getByDisplayValue('Domaine A')).toBeInTheDocument();
  const keys = invalidate.mock.calls.map((c) => JSON.stringify(c[0]?.queryKey));
  expect(keys).toEqual(expect.arrayContaining(['["entry-inbox"]', '["cave"]', '["movements"]', '["stats"]', '["locations"]']));
});

it('liste la confiance la plus basse en premier et « Tout valider » envoie les fiches gardées', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-high', ext('Domaine Sûr', 0.95, 12)), done('p-low', ext('Domaine Douteux', 0.4, null))],
  }));
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
  renderPage();
  const rows = await screen.findAllByRole('article');
  expect(within(rows[0]).getByDisplayValue('Domaine Douteux')).toBeInTheDocument();
  await userEvent.click(within(rows[0]).getByRole('button', { name: /Mettre de côté/ }));
  await userEvent.click(screen.getByRole('button', { name: /Tout valider \(1 vin/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  const items = bulk.mock.calls[0][0];
  expect(items).toHaveLength(1);
  expect(items[0].photoId).toBe('p-high');
  expect(await screen.findByText(/1 fiche validée/)).toBeInTheDocument();
});

it('garde une fiche modifiée telle quelle quand la liste se rafraîchit', async () => {
  const get = vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={qc}>
      <MemoryRouter><AConfirmerPage /></MemoryRouter>
    </QueryClientProvider>,
  );
  const field = await screen.findByDisplayValue('Domaine A');
  await userEvent.clear(field);
  await userEvent.type(field, 'Domaine Corrigé');
  await qc.refetchQueries({ queryKey: ['entry-inbox'] });
  await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
  expect(screen.getByDisplayValue('Domaine Corrigé')).toBeInTheDocument();
});

it('signale une fiche incomplète, ne la rend pas validable et la laisse hors de « Tout valider »', async () => {
  const incomplete = ext('Domaine Sûr', 0.4, null);
  incomplete.producer = { value: null, confidence: 0.4 };
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-ok', ext('Domaine Sûr', 0.95, 12)), done('p-incomplete', incomplete)],
  }));
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
  renderPage();
  await screen.findAllByRole('article');
  const card = screen.getByText('Producteur requis').closest('article')!;
  expect(within(card).getByRole('button', { name: /^Valider ce vin$/ })).toBeDisabled();
  expect(screen.getByText(/1 fiche incomplète/)).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: /Tout valider \(1 vin/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  const items = bulk.mock.calls[0][0];
  expect(items).toHaveLength(1);
  expect(items[0].photoId).toBe('p-ok');
});

it('écarte une fiche à valider et une photo illisible', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))],
    failed: [{ id: 'p-ko', status: 'FAILED', createdAt: '', errorMessage: 'Étiquette illisible' }],
  }));
  const dismiss = vi.spyOn(api, 'dismissPhoto').mockResolvedValue({ ok: true });
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  const { invalidate } = renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  await userEvent.click(within(card).getByRole('button', { name: /Écarter/ }));
  await waitFor(() => expect(dismiss).toHaveBeenCalledWith('p-a'));
  await waitFor(() => expect(screen.queryByDisplayValue('Domaine A')).not.toBeInTheDocument());
  await userEvent.click(within(await section(/Lecture impossible/)).getByRole('button', { name: /Écarter/ }));
  await waitFor(() => expect(dismiss).toHaveBeenCalledWith('p-ko'));
  await waitFor(() => expect(screen.queryByText('Étiquette illisible')).not.toBeInTheDocument());
  const keys = invalidate.mock.calls.map((c) => JSON.stringify(c[0]?.queryKey));
  expect(keys).toEqual(expect.arrayContaining(['["entry-inbox"]', '["cave"]', '["movements"]']));
});

it('demande confirmation avant d’écarter : annuler ne fait rien', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))],
    failed: [{ id: 'p-ko', status: 'FAILED', createdAt: '', errorMessage: 'Étiquette illisible' }],
  }));
  const dismiss = vi.spyOn(api, 'dismissPhoto').mockResolvedValue({ ok: true });
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  await userEvent.click(within(card).getByRole('button', { name: /Écarter/ }));
  await userEvent.click(within(await section(/Lecture impossible/)).getByRole('button', { name: /Écarter/ }));
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(confirm).toHaveBeenCalledWith('Écarter cette photo ? Elle ne sera plus proposée.');
  expect(dismiss).not.toHaveBeenCalled();
  expect(screen.getByText('Étiquette illisible')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('tab', { name: /À valider/ }));
  expect(screen.getByDisplayValue('Domaine A')).toBeInTheDocument();
});

it('écarte après confirmation acceptée', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
  const dismiss = vi.spyOn(api, 'dismissPhoto').mockResolvedValue({ ok: true });
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  await userEvent.click(within(card).getByRole('button', { name: /Écarter/ }));
  expect(confirm).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(dismiss).toHaveBeenCalledWith('p-a'));
});

it('nomme le vin dans le libellé de chaque bouton « Écarter », sinon « cette photo »', async () => {
  const unnamed = ext('Domaine B', 0.4, null);
  unnamed.producer = { value: null, confidence: 0.4 };
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-a', ext('Domaine A', 0.95, 6)), done('p-b', unnamed)],
    failed: [{ id: 'p-ko', status: 'FAILED', createdAt: '', errorMessage: 'Étiquette illisible' }],
  }));
  renderPage();
  await screen.findAllByRole('article');
  expect(screen.getByRole('button', { name: 'Écarter Domaine A 2019' })).toBeInTheDocument();
  expect(within(await section(/À valider/)).getByRole('button', { name: 'Écarter cette photo' })).toBeInTheDocument();
  expect(within(await section(/Lecture impossible/)).getByRole('button', { name: 'Écarter cette photo' })).toBeInTheDocument();
});

it('« Mettre de côté » retire la fiche de « Tout valider » pour cette visite seulement', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
  const dismiss = vi.spyOn(api, 'dismissPhoto');
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  expect(screen.queryByRole('button', { name: /Ignorer/ })).not.toBeInTheDocument();
  await userEvent.click(within(card).getByRole('button', { name: 'Mettre de côté' }));
  expect(screen.getByRole('button', { name: /Tout valider \(0 vin/ })).toBeDisabled();
  expect(screen.getByText(/les fiches mises de côté restent à confirmer/)).toBeInTheDocument();
  expect(dismiss).not.toHaveBeenCalled();
  await userEvent.click(within(card).getByRole('button', { name: 'Reprendre' }));
  expect(screen.getByRole('button', { name: /Tout valider \(1 vin/ })).toBeEnabled();
});

it('affiche le refus d’écarter une photo déjà utilisée', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
  vi.spyOn(api, 'dismissPhoto').mockRejectedValue(new api.ApiError(409, 'Photo déjà utilisée par une entrée'));
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  await userEvent.click(within(card).getByRole('button', { name: /Écarter/ }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Photo déjà utilisée par une entrée');
  expect(screen.getByDisplayValue('Domaine A')).toBeInTheDocument();
});

it('affiche l’erreur d’envoi et garde les fiches quand la validation échoue', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-high', ext('Domaine Sûr', 0.95, 12))] }));
  vi.spyOn(api, 'createMovementsBulk').mockRejectedValue(new api.ApiError(400, 'Liste de mouvements invalide'));
  renderPage();
  await screen.findAllByRole('article');
  await userEvent.click(screen.getByRole('button', { name: /Tout valider/ }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Liste de mouvements invalide');
  expect(screen.getAllByRole('article')).toHaveLength(1);
});

it('montre l’erreur propre à une fiche refusée', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-high', ext('Domaine Sûr', 0.95, 12))] }));
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => [
    { ok: false, idempotencyKey: items[0].idempotencyKey, error: 'Vin en conflit' },
  ]);
  renderPage();
  await screen.findAllByRole('article');
  await userEvent.click(screen.getByRole('button', { name: /Tout valider/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  expect(await screen.findByText('Vin en conflit')).toBeInTheDocument();
  const status = await screen.findByRole('status');
  expect(status).toHaveTextContent('0 fiche validée · 1 en erreur');
  expect(status).toHaveClass('badge--warn');
});

it('annonce une liste vide', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({}));
  renderPage();
  expect(await screen.findByText(/Aucun vin à confirmer/)).toBeInTheDocument();
});

it('pré-remplit l’emplacement de chaque fiche et l’envoie avec la fiche', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({
    toConfirm: [done('p-a', ext('Domaine A', 0.95, 6)), done('p-b', ext('Domaine B', 0.95, 12))],
  }));
  vi.spyOn(api, 'getLocations').mockResolvedValue([{ id: 'l1', zoneId: 'z1', zone: 'Garage', casier: null, position: null, label: 'Garage', lastUsed: true }]);
  vi.spyOn(api, 'getZones').mockResolvedValue([{ id: 'z1', name: 'Garage', indication: null, hasPhoto: false, sortOrder: 0, marker: null, grid: null }]);
  const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
  renderPage();
  await screen.findAllByRole('article');
  await waitFor(() => expect(screen.getAllByText('Garage', { selector: '.location-block__current' })).toHaveLength(2));
  const cardB = screen.getAllByRole('article').find((a) => within(a).queryByDisplayValue('Domaine B'))!;
  await userEvent.click(within(cardB).getByText('Emplacement'));
  await userEvent.selectOptions(within(cardB).getByLabelText('Zone'), 'Sans zone');
  await userEvent.type(within(cardB).getByLabelText('Casier'), 'C');
  await userEvent.click(screen.getByRole('button', { name: /Tout valider/ }));
  await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
  const byPhoto = Object.fromEntries(bulk.mock.calls[0][0].map((i) => [i.photoId, i.location]));
  expect(byPhoto).toEqual({ 'p-a': { zoneId: 'z1', casier: null, position: null }, 'p-b': { zoneId: null, casier: 'C', position: null } });
});

it('ne laisse pas valider tant que les emplacements ne sont pas lus', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
  vi.spyOn(api, 'getLocations').mockImplementation(() => new Promise(() => {}));
  renderPage();
  await screen.findAllByRole('article');
  expect(screen.getByRole('button', { name: /^Valider ce vin$/ })).toBeDisabled();
  expect(screen.getByRole('button', { name: /Tout valider/ })).toBeDisabled();
});

describe('emplacements illisibles ou sans réponse : la validation n’attend jamais plus de 2 s', () => {
  // Client aux réglages par défaut (3 nouvelles tentatives, ~7 s).
  function renderWithRetries() {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter><AConfirmerPage /></MemoryRouter>
      </QueryClientProvider>,
    );
  }

  it('erreur : les boutons reviennent dès l’erreur, sans nouvelles tentatives', async () => {
    vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
    const list = vi.spyOn(api, 'getLocations').mockRejectedValue(new api.ApiError(500, 'Erreur'));
    const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
    renderWithRetries();
    await screen.findAllByRole('article');
    await waitFor(() => expect(screen.getByRole('button', { name: /^Valider ce vin$/ })).toBeEnabled(), { timeout: 900 });
    expect(list).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: /^Valider ce vin$/ }));
    await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
    expect(bulk.mock.calls[0][0][0].location).toBeNull();
  });

  it('sans réponse : les boutons reviennent au bout de 2 s, fiches envoyées sans emplacement', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6))] }));
      vi.spyOn(api, 'getLocations').mockImplementation(() => new Promise(() => {}));
      const bulk = vi.spyOn(api, 'createMovementsBulk').mockImplementation(async (items) => items.map((i) => okResult(i.idempotencyKey)));
      renderWithRetries();
      await screen.findAllByRole('article');
      const all = screen.getByRole('button', { name: /Tout valider/ });
      expect(all).toBeDisabled();
      await act(async () => {
        vi.advanceTimersByTime(2000);
      });
      expect(all).toBeEnabled();
      expect(screen.getByRole('button', { name: /^Valider ce vin$/ })).toBeEnabled();
      fireEvent.click(all);
      await waitFor(() => expect(bulk).toHaveBeenCalledTimes(1));
      expect(bulk.mock.calls[0][0][0].location).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});

it('propose les appellations sur chaque photo, ids distincts, et signale une appellation inconnue', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p1', ext('Domaine A', 0.95, 6)), done('p2', ext('Domaine B', 0.95, 6))] }));
  const apps = vi.spyOn(api, 'getAppellations').mockResolvedValue([{ name: 'Bandol', similarity: 1 }] as never);
  renderPage();
  const fields = await screen.findAllByLabelText(/Appellation/);
  expect(fields).toHaveLength(2);
  expect(fields[0].id).not.toBe(fields[1].id);
  await waitFor(() => expect(apps).toHaveBeenCalledWith('Bandol'));
  apps.mockResolvedValue([]);
  await userEvent.clear(fields[0]);
  await userEvent.type(fields[0], 'Zzzz');
  expect(await screen.findByText(/Appellation inconnue du référentiel/)).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /^Valider ce vin$/ })[0]).toBeEnabled();
});

it('onglets : « À valider » par défaut, premier non vide sinon, flèches du clavier, dock en vins et bouteilles', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ failed: [{ id: 'p-ko', status: 'FAILED', createdAt: '', errorMessage: 'Étiquette illisible' }] }));
  const first = renderPage;
  first();
  expect(await screen.findByRole('tab', { name: 'Lecture impossible (1)' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tab', { name: 'À valider (0)' })).toHaveAttribute('aria-selected', 'false');
  screen.getByRole('tab', { name: 'Lecture impossible (1)' }).focus();
  await userEvent.keyboard('{ArrowRight}');
  expect(screen.getByRole('tab', { name: 'À valider (0)' })).toHaveAttribute('aria-selected', 'true');
});

it('dock : « Tout valider (N vins · M bouteilles) » somme les quantités des fiches gardées', async () => {
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p-a', ext('Domaine A', 0.95, 6)), done('p-b', ext('Domaine B', 0.95, 12))] }));
  renderPage();
  expect(await screen.findByRole('button', { name: 'Tout valider (2 vins · 18 bouteilles)' })).toBeInTheDocument();
  expect(screen.getByText('2 prêts')).toBeInTheDocument();
});

it('carte : couleur et format lus, apogée estimée quand l’api la donne', async () => {
  const apogee: api.Apogee = { min: 2026, max: 2034, confidence: 'FAIBLE', status: 'A_BOIRE', reason: null, source: 'REGLE' };
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [{ ...done('p-a', ext('Domaine A', 0.95, 6)), apogee }] }));
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  expect(within(card).getByText('Rouge · 75 cl')).toBeInTheDocument();
  expect(within(card).getByText(/À boire entre 2026 et 2034/)).toHaveTextContent('À boire entre 2026 et 2034 · estimée');
});

it('carte : rien d’inventé quand la couleur, le format ou l’apogée manquent', async () => {
  const e = { ...ext('Domaine B', 0.95, 6), color: { value: null, confidence: 0 }, formatCl: { value: 150, confidence: 1 } };
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [{ ...done('p-b', e), apogee: null }] }));
  renderPage();
  const card = (await screen.findAllByRole('article'))[0];
  expect(within(card).getByText('150 cl')).toBeInTheDocument();
  expect(within(card).queryByText(/Rouge/)).toBeNull();
  expect(within(card).queryByText(/À boire/)).toBeNull();
});

it('« En cours d’analyse » : avancement de la rafale en tête', async () => {
  vi.spyOn(api, 'getPhotoQueueStatus').mockResolvedValue({ waiting: 2, oldestWaitingAt: null, lastReason: null, batches: [{ batchId: 'lot-1', done: 6, total: 8 }] });
  vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ inProgress: [{ id: 'p-wait', status: 'PENDING', createdAt: '' }] }));
  renderPage();
  await screen.findByRole('tab', { name: /En cours d’analyse/ });
  const panel = await section(/En cours d’analyse/);
  expect(await within(panel).findByText('6/8 photos traitées')).toBeInTheDocument();
  expect(within(panel).getByRole('progressbar', { name: 'Lot de photos : 6 sur 8 traitées' })).toBeInTheDocument();
});

describe('contre-étiquette', () => {
  const blank = (): api.WineExtraction => ({ ...ext('', 0, null), producer: { value: null, confidence: 0 }, appellation: { value: null, confidence: 0 }, vintage: { value: null, confidence: 0 } });
  beforeEach(() => vi.stubGlobal('createImageBitmap', vi.fn(async () => ({}))));
  afterEach(() => vi.unstubAllGlobals());

  it('« Ajouter le verso » complète les champs vides et envoie le code-barres décodé sur le téléphone', async () => {
    detect.mockResolvedValueOnce([{ rawValue: '3760123456784' }]);
    vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p1', blank())] }));
    const read = vi.spyOn(api, 'readBackLabel').mockResolvedValue({ extraction: ext('Domaine Tempier', 0.9, null), ean: '3760123456784' });
    renderPage();
    const input = await screen.findByLabelText('Photographier la contre-étiquette');
    await userEvent.upload(input, new File(['v'], 'verso.jpg', { type: 'image/jpeg' }));
    await waitFor(() => expect(read).toHaveBeenCalledWith('p1', expect.any(Blob), '3760123456784'));
    expect(await screen.findByDisplayValue('Domaine Tempier')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Verso lu : producteur, appellation, millésime complétés · code-barres 3760123456784');
  });

  it('une correction faite à la main, avant ou pendant la lecture, est gardée', async () => {
    const low = { ...blank(), appellation: { value: 'Bandal', confidence: 0.4 } };
    vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p1', low)] }));
    let answer!: (v: { extraction: api.WineExtraction; ean: string | null }) => void;
    vi.spyOn(api, 'readBackLabel').mockReturnValue(new Promise((res) => { answer = res; }));
    renderPage();
    const appellation = await screen.findByDisplayValue('Bandal');
    await userEvent.clear(appellation);
    await userEvent.type(appellation, 'Bandol rouge');
    await userEvent.upload(screen.getByLabelText('Photographier la contre-étiquette'), new File(['v'], 'verso.jpg', { type: 'image/jpeg' }));
    // Pendant la lecture : le millésime est saisi à la main.
    const vintage = screen.getByLabelText(/Millésime/);
    await userEvent.type(vintage, '2018');
    answer({ extraction: { ...ext('Domaine Tempier', 0.9, null), vintage: { value: 2019, confidence: 0.95 } }, ean: null });
    expect(await screen.findByDisplayValue('Domaine Tempier')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Bandol rouge')).toBeInTheDocument();
    expect(screen.getByDisplayValue('2018')).toBeInTheDocument();
  });

  it('lecture impossible : message, la fiche reste validable', async () => {
    vi.spyOn(api, 'getEntryInbox').mockResolvedValue(inbox({ toConfirm: [done('p1', ext('Domaine Sûr', 0.95, null))] }));
    vi.spyOn(api, 'readBackLabel').mockRejectedValue(new api.ApiError(503, 'Lecture du verso impossible pour le moment, réessayez dans un instant'));
    renderPage();
    await userEvent.upload(await screen.findByLabelText('Photographier la contre-étiquette'), new File(['v'], 'verso.jpg', { type: 'image/jpeg' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Lecture du verso impossible pour le moment');
    expect(screen.getByRole('button', { name: 'Valider ce vin' })).toBeEnabled();
  });
});
