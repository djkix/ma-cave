import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { CavesModule } from '../caves/caves.module';
import { mainCaveId } from '../caves/main-cave';
import { loadEnv } from '../config/env';
import { PrismaService } from '../prisma/prisma.service';
import { ClimateController } from './climate.controller';
import { ClimateConfig, ClimateService } from './climate.service';

/** Configuration lue du .env : sans adresse ni jeton, ou sans aucun capteur, la fonction est éteinte. */
export function climateConfig(): ClimateConfig | null {
  const env = loadEnv();
  if (!env.HA_URL || !env.HA_TOKEN || (!env.HA_TEMPERATURE_ENTITY && !env.HA_HUMIDITY_ENTITY)) return null;
  return {
    url: env.HA_URL, token: env.HA_TOKEN,
    temperatureEntity: env.HA_TEMPERATURE_ENTITY ?? null, humidityEntity: env.HA_HUMIDITY_ENTITY ?? null,
    temperature: { min: env.CAVE_TEMPERATURE_MIN, max: env.CAVE_TEMPERATURE_MAX },
    humidity: { min: env.CAVE_HUMIDITY_MIN, max: env.CAVE_HUMIDITY_MAX },
  };
}

@Module({
  imports: [AuthModule, CavesModule],
  controllers: [ClimateController],
  providers: [
    {
      provide: ClimateService,
      inject: [PrismaService],
      useFactory: (prisma: PrismaService) => new ClimateService(climateConfig(), () => mainCaveId(prisma), (url, init) => fetch(url, init)),
    },
  ],
})
export class ClimateModule {}
