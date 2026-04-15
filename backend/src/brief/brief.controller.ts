import { Controller, Post, Body } from '@nestjs/common';
import { BriefService } from './brief.service';
import { CreateBriefDto } from './dto/create-brief.dto';
import { BriefResponseDto } from './dto/brief-response.dto';
import { ResolveAmbiguitiesDto } from './dto/resolve-ambiguities.dto';

@Controller('brief')
export class BriefController {
  constructor(private readonly briefService: BriefService) {}

  @Post()
  async processBrief(@Body() createBriefDto: CreateBriefDto): Promise<BriefResponseDto> {
    return this.briefService.processBrief(createBriefDto);
  }

  @Post('resolve-ambiguities')
  async resolveAmbiguities(@Body() resolveAmbiguitiesDto: ResolveAmbiguitiesDto): Promise<BriefResponseDto> {
    return this.briefService.resolveAmbiguities(resolveAmbiguitiesDto.briefId, resolveAmbiguitiesDto.resolutions);
  }
}
