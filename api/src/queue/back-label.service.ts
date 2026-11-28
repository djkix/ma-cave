import { BadRequestException, ConflictException, Inject, Injectable, Logger, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
import { ImageNormalizationService } from '../photos/image-normalization.service';
import { PrismaService } from '../prisma/prisma.service';
import { GeminiPausedError } from '../vision/gemini-pause';
import { VISION_PROVIDER, VisionProvider, WineExtraction } from '../vision/vision-provider.interface';
import { CaveBudgetShareExceededError, VisionBudgetService } from './vision-budget.service';

const UNAVAILABLE = 'Lecture du verso impossible pour le moment, réessayez dans un instant';
const CAVE_SHARE_REACHED = 'Part mensuelle de cette cave atteinte — lecture du verso possible le mois prochain';

/**
 * Contre-étiquette d'une photo d'entrée encore à confirmer : lue par Gemini comme
 * l'étiquette (le téléphone fusionne ce qui manque à la fiche), son code-barres
 * (décodé sur le téléphone) retenu sur la photo puis sur le vin à la validation.
 * L'image du verso n'est pas gardée. Un échec ne bloque jamais la validation.
 */
@Injectable()
export class BackLabelService {
  private readonly logger = new Logger(BackLabelService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly normalization: ImageNormalizationService,
    @Inject(VISION_PROVIDER) private readonly vision: VisionProvider,
    private readonly budget: VisionBudgetService,
  ) {}

  async read(caveId: string, photoId: string, image: Buffer, ean: string | null): Promise<{ extraction: WineExtraction; ean: string | null }> {
    const photo = await this.prisma.photo.findFirst({
      where: { id: photoId, caveId, purpose: 'ENTRY', dismissedAt: null },
      select: { id: true, ean: true, movements: { select: { id: true }, take: 1 } },
    });
    if (!photo) throw new NotFoundException('Photo introuvable');
    if (photo.movements.length > 0) throw new ConflictException('Ce vin est déjà entré en stock');
    let buffer: Buffer;
    try {
      ({ buffer } = await this.normalization.normalize(image));
    } catch {
      throw new BadRequestException('Image illisible ou format non pris en charge');
    }
    let result;
    try {
      await this.budget.assertUnderCap();
      await this.budget.assertCaveUnderShare(caveId);
      result = await this.vision.extractWineLabel(buffer, 'image/jpeg', 'ENTRY');
    } catch (e) {
      this.logger.warn(`Verso de la photo ${photoId} non lu : ${e instanceof Error ? e.message : String(e)}`);
      if (e instanceof CaveBudgetShareExceededError) throw new ServiceUnavailableException(CAVE_SHARE_REACHED);
      if (e instanceof GeminiPausedError) throw new ServiceUnavailableException(e.message);
      throw new ServiceUnavailableException(UNAVAILABLE);
    }
    // Le coût du verso s'ajoute à celui de la photo : il compte dans la part de la cave.
    const keepEan = ean && !photo.ean ? { ean } : {};
    const after = await this.prisma.photo.update({
      where: { id: photoId },
      data: { costCents: { increment: result.costCents }, ...keepEan },
      select: { movements: { select: { wineId: true }, take: 1 } },
    });
    // Vin validé pendant la lecture : la validation n'a pas vu le code-barres, il va au vin ici.
    const wineId = after.movements[0]?.wineId;
    if (keepEan.ean && wineId) await this.prisma.wine.updateMany({ where: { id: wineId, ean: null }, data: { ean: keepEan.ean } });
    return { extraction: result.extraction, ean: photo.ean ?? ean ?? null };
  }
}
