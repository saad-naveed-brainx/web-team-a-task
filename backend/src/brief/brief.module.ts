import { Module } from '@nestjs/common';
import { BriefService } from './brief.service';
import { BriefController } from './brief.controller';
import { BriefStoreModule } from '../brief-store/brief-store.module';
import { AIProcessingModule } from '../ai-processing/ai-processing.module';

@Module({
  imports: [BriefStoreModule, AIProcessingModule],
  controllers: [BriefController],
  providers: [BriefService],
})
export class BriefModule {}
