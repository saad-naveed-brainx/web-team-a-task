import { BriefService } from './brief.service';
import { CreateBriefDto } from './dto/create-brief.dto';
import { BriefResponseDto } from './dto/brief-response.dto';
import { ResolveAmbiguitiesDto } from './dto/resolve-ambiguities.dto';
export declare class BriefController {
    private readonly briefService;
    constructor(briefService: BriefService);
    processBrief(createBriefDto: CreateBriefDto): Promise<BriefResponseDto>;
    resolveAmbiguities(resolveAmbiguitiesDto: ResolveAmbiguitiesDto): Promise<BriefResponseDto>;
}
