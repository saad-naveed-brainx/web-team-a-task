interface BriefData {
    id: string;
    rawText: string;
    currentContent: string;
    ambiguities: {
        question: string;
        clarification?: string;
    }[];
    tasks: string[];
    status: 'initial' | 'pending_clarification' | 'tasks_generated';
}
export declare class BriefStoreService {
    private briefs;
    saveBrief(rawText: string): BriefData;
    getBrief(id: string): BriefData | undefined;
    updateBrief(id: string, updates: Partial<BriefData>): BriefData | undefined;
}
export {};
