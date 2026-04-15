"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BriefStoreService = void 0;
const common_1 = require("@nestjs/common");
let BriefStoreService = class BriefStoreService {
    constructor() {
        this.briefs = new Map();
    }
    saveBrief(rawText) {
        const id = Math.random().toString(36).substring(2, 9);
        const newBrief = {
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
    getBrief(id) {
        return this.briefs.get(id);
    }
    updateBrief(id, updates) {
        const brief = this.briefs.get(id);
        if (brief) {
            Object.assign(brief, updates);
            this.briefs.set(id, brief);
        }
        return brief;
    }
};
exports.BriefStoreService = BriefStoreService;
exports.BriefStoreService = BriefStoreService = __decorate([
    (0, common_1.Injectable)()
], BriefStoreService);
//# sourceMappingURL=brief-store.service.js.map