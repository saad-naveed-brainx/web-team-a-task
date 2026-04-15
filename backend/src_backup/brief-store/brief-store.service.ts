import { Injectable } from '@nestjs/common';

interface BriefData {
  id: string;
  rawText: string;
  currentContent: string; // Brief content updated with clarifications
  ambiguities: { question: string; clarification?: string }[];
  tasks: string[];
  status: 'initial' | 'pending_clarification' | 'tasks_generated';
}

@Injectable()
export class BriefStoreService {
  private briefs: Map<string, BriefData> = new Map();

  saveBrief(rawText: string): BriefData {
    const id = Math.random().toString(36).substring(2, 9); // Simple ID generation
    const newBrief: BriefData = {
      id,
      rawText,
      currentContent: rawText,
      ambiguities: [],
      tasks: [],
      status: 'initial',
    };
    this.briefs.set(id, newBrief);
    return newBrief;
  }

  getBrief(id: string): BriefData | undefined {
    return this.briefs.get(id);
  }

  updateBrief(id: string, updates: Partial<BriefData>): BriefData | undefined {
    const brief = this.briefs.get(id);
    if (brief) {
      Object.assign(brief, updates);
      this.briefs.set(id, brief);
    }
    return brief;
  }
}
