import { Module } from '@nestjs/common';
import { BriefStoreService } from './brief-store.service';

@Module({
  providers: [BriefStoreService],
  exports: [BriefStoreService], // Make it available to other modules
})
export class BriefStoreModule {}
