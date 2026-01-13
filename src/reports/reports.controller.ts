import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';
import { RolesGuard } from '../auth/guard/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { Role } from '../common/constants';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('summary')
    async getSummary(
        @Query('fromDate') fromDate?: string,
        @Query('toDate') toDate?: string,
    ) {
        return this.reportsService.getSummary(fromDate, toDate);
    }

    @Get('export')
    async export(@Query('format') format: 'pdf' | 'csv' | 'xlsx') {
        const data = await this.reportsService.getExportData(format);
        if (format === 'csv') {
            return {
                message: 'Export successful',
                data: data,
                format: 'csv'
            };
        }
        return {
            message: `Export for ${format} is currently a placeholder. CSV is fully implemented.`,
            data: data,
        };
    }
}
