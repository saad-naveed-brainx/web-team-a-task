import { Injectable } from '@nestjs/common';
import { CreateBriefDto } from './dto/create-brief.dto';
import { BriefResponseDto } from './dto/brief-response.dto';
import { BriefStoreService } from '../brief-store/brief-store.service';
import { AIProcessingService } from '../ai-processing/ai-processing.service';

@Injectable()
export class BriefService {
  constructor(
    private readonly briefStoreService: BriefStoreService,
    private readonly aiProcessingService: AIProcessingService,
  ) {}

  async processBrief(createBriefDto: CreateBriefDto): Promise<BriefResponseDto> {
    const brief = this.briefStoreService.saveBrief(createBriefDto.text);

    const aiResult = await this.aiProcessingService.analyzeBrief(brief.currentContent);

    if (aiResult.ambiguities && aiResult.ambiguities.length > 0) {
      const structuredAmbiguities = aiResult.ambiguities.map(q => ({ question: q }));
      this.briefStoreService.updateBrief(brief.id, {
        ambiguities: structuredAmbiguities,
        status: 'pending_clarification',
      });
      return { briefId: brief.id, ambiguities: aiResult.ambiguities };
    } else {
      const tasks = aiResult.tasks || []; // Ensure tasks is an array
      this.briefStoreService.updateBrief(brief.id, {
        tasks,
        status: 'tasks_generated',
      });
      return { briefId: brief.id, tasks };
    }
  }

  async resolveAmbiguities(briefId: string, resolutions: { ambiguity: string; clarification: string }[]): Promise<BriefResponseDto> {
    const brief = this.briefStoreService.getBrief(briefId);
    if (!brief) {
      throw new Error('Brief not found.');
    }

    let updatedBriefContent = brief.rawText;
    const newAmbiguities = brief.ambiguities.map(amb => {
      const resolution = resolutions.find(r => r.ambiguity === amb.question);
      if (resolution) {
        updatedBriefContent += `\nUser Clarification for "${amb.question}": ${resolution.clarification}`;
        return { ...amb, clarification: resolution.clarification };
      }
      return amb;
    });

    this.briefStoreService.updateBrief(briefId, {
      ambiguities: newAmbiguities,
      currentContent: updatedBriefContent,
    });

    const aiResult = await this.aiProcessingService.analyzeBrief(updatedBriefContent);

    if (aiResult.ambiguities && aiResult.ambiguities.length > 0) {
      const structuredAmbiguities = aiResult.ambiguities.map(q => ({ question: q }));
      this.briefStoreService.updateBrief(brief.id, {
        ambiguities: structuredAmbiguities,
        status: 'pending_clarification',
      });
      return { briefId: brief.id, ambiguities: aiResult.ambiguities };
    } else {
      const tasks = aiResult.tasks || [];
      this.briefStoreService.updateBrief(brief.id, {
        tasks,
        status: 'tasks_generated',
      });
      return { briefId: brief.id, tasks };
    }
  }
}
