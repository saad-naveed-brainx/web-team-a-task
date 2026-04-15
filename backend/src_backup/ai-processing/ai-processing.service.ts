import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class AIProcessingService {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('api_key'),
    });
  }

  async analyzeBrief(briefContent: string): Promise<{ ambiguities?: string[]; tasks?: string[] }> {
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
      } else if (parsedResponse.type === 'tasks') {
        return { tasks: parsedResponse.data };
      } else {
        throw new Error('Unexpected AI response format for analysis.');
      }
    } catch (error) {
      console.error('Error analyzing brief with OpenAI:', error);
      return { tasks: ['Error processing brief with AI. Please try again.'] };
    }
  }

  async generateTasks(briefContent: string): Promise<string[]> {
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
      } else {
        throw new Error('Unexpected AI response format for task generation.');
      }
    } catch (error) {
      console.error('Error generating tasks with OpenAI:', error);
      return ['Error generating tasks with AI. Please try again.'];
    }
  }
}
