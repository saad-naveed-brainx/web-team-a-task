import { ConfigService } from '@nestjs/config';
export declare class AIProcessingService {
    private configService;
    private openai;
    constructor(configService: ConfigService);
    analyzeBrief(briefContent: string): Promise<{
        ambiguities?: string[];
        tasks?: string[];
    }>;
    generateTasks(briefContent: string): Promise<string[]>;
}
