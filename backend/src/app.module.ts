import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BriefModule } from './brief/brief.module';
import { AIProcessingModule } from './ai-processing/ai-processing.module';
import { BriefStoreModule } from './brief-store/brief-store.module';

@Module({
  imports: [ConfigModule.forRoot(), BriefModule, AIProcessingModule, BriefStoreModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
