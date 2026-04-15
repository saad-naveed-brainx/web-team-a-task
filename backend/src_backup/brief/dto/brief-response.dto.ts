
export class BriefResponseDto {
  briefId: string; // To track the brief across resolution steps
  ambiguities?: string[];
  tasks?: string[];
}
