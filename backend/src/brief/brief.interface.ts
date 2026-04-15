export interface Brief {
  id: string; // Unique ID for the brief session
  rawText: string;
  currentContent: string; // Brief content updated with clarifications
  ambiguities: {
    id: string;
    question: string;
    resolved: boolean;
    clarification?: string;
  }[];
  tasks: string[];
  status: 'pending_clarification' | 'tasks_generated';
}
