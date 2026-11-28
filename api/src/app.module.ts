import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AccordsModule } from './accords/accords.module';
import { AdminModule } from './admin/admin.module';
import { AppellationsModule } from './appellations/appellations.module';
import { ApogeeModule } from './apogee/apogee.module';
import { AuthModule } from './auth/auth.module';
import { BackupModule } from './backup/backup.module';
import { CaveModule } from './cave/cave.module';
import { ExportModule } from './export/export.module';
import { HealthController } from './health/health.controller';
import { ImageSearchModule } from './image-search/image-search.module';
import { LocationsModule } from './locations/locations.module';
import { MovementsModule } from './movements/movements.module';
import { PairingModule } from './pairing/pairing.module';
import { PhotosModule } from './photos/photos.module';
import { ProducersModule } from './producers/producers.module';
import { PrismaModule } from './prisma/prisma.module';
import { QueueModule } from './queue/queue.module';
import { QuotesModule } from './quotes/quotes.module';
import { ReadingQualityModule } from './reading-quality/reading-quality.module';
import { TraitsModule } from './traits/traits.module';
import { StatsModule } from './stats/stats.module';
import { WinesModule } from './wines/wines.module';
import { ClimateModule } from './climate/climate.module';
import { ZonesModule } from './zones/zones.module';

// Pas de limitation de débit globale (une liste de cave charge une vignette par vin) : seules les routes coûteuses ou sensibles
// (upload, connexion, retour Google, export, régénérations Gemini, invitations) portent ThrottlerGuard, avec leur propre
// plafond. La seule garde globale est PendingGuard (AuthModule).
@Module({
  imports: [
    ThrottlerModule.forRoot([{ name: 'default', ttl: 60_000, limit: 120 }]),
    PrismaModule,
    AuthModule,
    ClimateModule,
    AdminModule,
    ReadingQualityModule,
    StatsModule,
    ApogeeModule,
    AppellationsModule,
    WinesModule,
    PhotosModule,
    QueueModule,
    LocationsModule,
    QuotesModule,
    MovementsModule,
    PairingModule,
    TraitsModule,
    ProducersModule,
    ExportModule,
    BackupModule,
    CaveModule,
    ImageSearchModule,
    ZonesModule,
    AccordsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
