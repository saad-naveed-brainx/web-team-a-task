"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriefService = void 0;
const common_1 = require("@nestjs/common");
const brief_store_service_1 = require("../brief-store/brief-store.service");
const ai_processing_service_1 = require("../ai-processing/ai-processing.service");
let BriefService = class BriefService {
    constructor(briefStoreService, aiProcessingService) {
        this.briefStoreService = briefStoreService;
        this.aiProcessingService = aiProcessingService;
    }
    async processBrief(createBriefDto) {
        const brief = this.briefStoreService.saveBrief(createBriefDto.text);
        const aiResult = await this.aiProcessingService.analyzeBrief(brief.currentContent);
        if (aiResult.ambiguities && aiResult.ambiguities.length > 0) {
            const structuredAmbiguities = aiResult.ambiguities.map(q => ({ question: q }));
            this.briefStoreService.updateBrief(brief.id, {
                ambiguities: structuredAmbiguities,
                status: 'pending_clarification',
            });
            return { briefId: brief.id, ambiguities: aiResult.ambiguities };
        }
        else {
            const tasks = aiResult.tasks || [];
            this.briefStoreService.updateBrief(brief.id, {
                tasks,
                status: 'tasks_generated',
            });
            return { briefId: brief.id, tasks };
        }
    }
    async resolveAmbiguities(briefId, resolutions) {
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
        }
        else {
            const tasks = aiResult.tasks || [];
            this.briefStoreService.updateBrief(brief.id, {
                tasks,
                status: 'tasks_generated',
            });
            return { briefId: brief.id, tasks };
        }
    }
};
exports.BriefService = BriefService;
exports.BriefService = BriefService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [brief_store_service_1.BriefStoreService,
        ai_processing_service_1.AIProcessingService])
], BriefService);
//# sourceMappingURL=brief.service.js.map