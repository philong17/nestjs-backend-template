import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';
import { IsPublic } from '@common/decorators/public.decorator';

@ApiTags('Health Check')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @IsPublic()
  @ApiOperation({ summary: 'Check system health status' })
  @ApiResponse({ status: 200, description: 'System is healthy' })
  async check() {
    return this.healthService.check();
  }

  @Get('simple')
  @IsPublic()
  @ApiOperation({ summary: 'Simple health check' })
  simple() {
    return {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
