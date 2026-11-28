import { BadRequestException, Body, Controller, HttpCode, Param, ParseUUIDPipe, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { AuthenticatedGuard } from '../auth/authenticated.guard';
import { CaveRole, CurrentCave } from '../caves/cave-access.decorators';
import { CaveAccessGuard } from '../caves/cave-access.guard';
import type { CaveAccess } from '../caves/cave-context.service';
import { eanSchema } from '../photos/photos.controller';
import { BackLabelService } from './back-label.service';

const ALLOWED = new Set(['image/jpeg', 'image/png', 'image/webp']);

/** Contre-étiquette d'une fiche « À confirmer » : propriétaire, photo de la cave courante. */
@Controller('photos')
@UseGuards(AuthenticatedGuard, CaveAccessGuard)
export class BackLabelController {
  constructor(private readonly backLabel: BackLabelService) {}

  // Un appel Gemini par verso : 10 par minute et par IP.
  @Post(':id/back')
  @HttpCode(200)
  @CaveRole('OWNER')
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 20 * 1024 * 1024 } }))
  read(@CurrentCave() cave: CaveAccess, @Param('id', ParseUUIDPipe) id: string, @UploadedFile() file?: Express.Multer.File, @Body('ean') rawEan?: string) {
    if (!file) throw new BadRequestException('Fichier « file » manquant');
    if (!ALLOWED.has(file.mimetype)) throw new BadRequestException('Format d’image non pris en charge');
    const ean = rawEan === undefined || rawEan === '' ? null : eanSchema.safeParse(rawEan);
    if (ean && !ean.success) throw new BadRequestException('Code-barres invalide');
    return this.backLabel.read(cave.caveId, id, file.buffer, ean ? ean.data : null);
  }
}
