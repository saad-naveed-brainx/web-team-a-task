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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriefController = void 0;
const common_1 = require("@nestjs/common");
const brief_service_1 = require("./brief.service");
const create_brief_dto_1 = require("./dto/create-brief.dto");
const resolve_ambiguities_dto_1 = require("./dto/resolve-ambiguities.dto");
let BriefController = class BriefController {
    constructor(briefService) {
        this.briefService = briefService;
    }
    async processBrief(createBriefDto) {
        return this.briefService.processBrief(createBriefDto);
    }
    async resolveAmbiguities(resolveAmbiguitiesDto) {
        return this.briefService.resolveAmbiguities(resolveAmbiguitiesDto.briefId, resolveAmbiguitiesDto.resolutions);
    }
};
exports.BriefController = BriefController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_brief_dto_1.CreateBriefDto]),
    __metadata("design:returntype", Promise)
], BriefController.prototype, "processBrief", null);
__decorate([
    (0, common_1.Post)('resolve-ambiguities'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [resolve_ambiguities_dto_1.ResolveAmbiguitiesDto]),
    __metadata("design:returntype", Promise)
], BriefController.prototype, "resolveAmbiguities", null);
exports.BriefController = BriefController = __decorate([
    (0, common_1.Controller)('brief'),
    __metadata("design:paramtypes", [brief_service_1.BriefService])
], BriefController);
//# sourceMappingURL=brief.controller.js.map