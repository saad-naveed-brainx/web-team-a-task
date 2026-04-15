import { Module } from '@nestjs/common';
import { BriefModule } from './brief/brief.module';
import { AiProcessingModule } from './ai-processing/ai-processing.module';
import { BriefStoreModule } from './brief-store/brief-store.module';

@Module({
  imports: [BriefModule, AiProcessingModule, BriefStoreModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
