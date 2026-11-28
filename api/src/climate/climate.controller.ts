import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthenticatedGuard } from '../auth/authenticated.guard';
import { CaveRole, CurrentCave } from '../caves/cave-access.decorators';
import { CaveAccessGuard } from '../caves/cave-access.guard';
import type { CaveAccess } from '../caves/cave-context.service';
import { ClimateService } from './climate.service';

/** Climat de la cave (Home Assistant) : lisible par tout membre ; vide hors de la cave principale. */
@Controller('climate')
@UseGuards(AuthenticatedGuard, CaveAccessGuard)
export class ClimateController {
  constructor(private readonly climate: ClimateService) {}

  @Get()
  @CaveRole('VIEWER')
  get(@CurrentCave() cave: CaveAccess) {
    return this.climate.get(cave.caveId);
  }
}
