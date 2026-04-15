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
exports.AIProcessingService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const openai_1 = require("openai");
let AIProcessingService = class AIProcessingService {
    constructor(configService) {
        this.configService = configService;
        this.openai = new openai_1.default({
            apiKey: this.configService.get('API_KEY'),
        });
    }
    async analyzeBrief(briefContent) {
        const prompt = `Analyze the following client brief. Identify distinct development tasks and any ambiguities that require clarification. If there are ambiguities, list them as clear questions. If the brief is clear and ready for tasks, list the tasks directly.

Client Brief: """
${briefContent}
"""

Output Format (JSON):
{
  "type": "ambiguities",
  "data": ["Question 1?", "Question 2?"]
} 
OR
{
  "type": "tasks",
  "data": ["Task 1", "Task 2"]
}`;
        try {
            const chatCompletion = await this.openai.chat.completions.create({
                messages: [{
                        role: 'user',
                        content: prompt
                    }],
                model: 'gpt-3.5-turbo',
                response_format: { type: 'json_object' }
            });
            const responseContent = chatCompletion.choices[0].message.content;
            const parsedResponse = JSON.parse(responseContent);
            if (parsedResponse.type === 'ambiguities') {
                return { ambiguities: parsedResponse.data };
            }
            else if (parsedResponse.type === 'tasks') {
                return { tasks: parsedResponse.data };
            }
            else {
                throw new Error('Unexpected AI response format for analysis.');
            }
        }
        catch (error) {
            console.error('Error analyzing brief with OpenAI:', error);
            return { tasks: ['Error processing brief with AI. Please try again.'] };
        }
    }
    async generateTasks(briefContent) {
        const prompt = `Based on the following client brief (which has been clarified if necessary), generate a list of dev-ready, actionable tasks. Ensure each task is clear and specific.

Client Brief: """
${briefContent}
"""

Output Format (JSON):
{
  "tasks": ["Task 1", "Task 2", "Task 3"]
}`;
        try {
            const chatCompletion = await this.openai.chat.completions.create({
                messages: [{
                        role: 'user',
                        content: prompt
                    }],
                model: 'gpt-3.5-turbo',
                response_format: { type: 'json_object' }
            });
            const responseContent = chatCompletion.choices[0].message.content;
            const parsedResponse = JSON.parse(responseContent);
            if (parsedResponse.tasks) {
                return parsedResponse.tasks;
            }
            else {
                throw new Error('Unexpected AI response format for task generation.');
            }
        }
        catch (error) {
            console.error('Error generating tasks with OpenAI:', error);
            return ['Error generating tasks with AI. Please try again.'];
        }
    }
};
exports.AIProcessingService = AIProcessingService;
exports.AIProcessingService = AIProcessingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AIProcessingService);
//# sourceMappingURL=ai-processing.service.js.map