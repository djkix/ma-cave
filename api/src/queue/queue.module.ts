import { Module } from '@nestjs/common';
import { loadEnv } from '../config/env';
import { AuthModule } from '../auth/auth.module';
import { CavesModule } from '../caves/caves.module';
import { PhotosModule } from '../photos/photos.module';
import { VisionModule } from '../vision/vision.module';
import { BackLabelController } from './back-label.controller';
import { BackLabelService } from './back-label.service';
import { EntryBatchProcessor } from './entry-batch.processor';
import { ExtractionProcessor } from './extraction.processor';
import { VISION_MONTHLY_CAP_CENTS, VisionBudgetService } from './vision-budget.service';

@Module({
  imports: [PhotosModule, VisionModule, AuthModule, CavesModule],
  controllers: [BackLabelController],
  providers: [
    BackLabelService,
    ExtractionProcessor,
    EntryBatchProcessor,
    VisionBudgetService,
    { provide: VISION_MONTHLY_CAP_CENTS, useFactory: () => loadEnv().GEMINI_MONTHLY_CAP_CENTS },
  ],
  exports: [ExtractionProcessor, EntryBatchProcessor, VisionBudgetService],
})
export class QueueModule {}
