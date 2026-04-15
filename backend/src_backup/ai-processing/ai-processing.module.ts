import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AIProcessingService } from './ai-processing.service';

@Module({
  imports: [ConfigModule],
  providers: [AIProcessingService],
  exports: [AIProcessingService],
})
export class AIProcessingModule {}
