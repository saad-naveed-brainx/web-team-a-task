export class ResolveAmbiguitiesDto {
  briefId: string;
  resolutions: { ambiguity: string; clarification: string }[];
}
