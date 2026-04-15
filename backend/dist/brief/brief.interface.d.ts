export interface Brief {
    id: string;
    rawText: string;
    currentContent: string;
    ambiguities: {
        id: string;
        question: string;
        resolved: boolean;
        clarification?: string;
    }[];
    tasks: string[];
    status: 'pending_clarification' | 'tasks_generated';
}
