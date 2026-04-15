import { CreateBriefDto } from './dto/create-brief.dto';
import { BriefResponseDto } from './dto/brief-response.dto';
import { BriefStoreService } from '../brief-store/brief-store.service';
import { AIProcessingService } from '../ai-processing/ai-processing.service';
export declare class BriefService {
    private readonly briefStoreService;
    private readonly aiProcessingService;
    constructor(briefStoreService: BriefStoreService, aiProcessingService: AIProcessingService);
    processBrief(createBriefDto: CreateBriefDto): Promise<BriefResponseDto>;
    resolveAmbiguities(briefId: string, resolutions: {
        ambiguity: string;
        clarification: string;
    }[]): Promise<BriefResponseDto>;
}
