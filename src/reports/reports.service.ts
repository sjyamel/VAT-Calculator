import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TransactionStatus } from '../common/constants';

@Injectable()
export class ReportsService {
    constructor(private prisma: PrismaService) { }

    async getSummary(fromDate?: string, toDate?: string) {
        const where: any = {
            status: TransactionStatus.FINALIZED,
        };

        if (fromDate || toDate) {
            where.createdAt = {};
            if (fromDate) where.createdAt.gte = new Date(fromDate);
            if (toDate) where.createdAt.lte = new Date(toDate);
        }

        const aggregates = await this.prisma.transaction.aggregate({
            where,
            _sum: {
                grandTotal: true,
                vatTotal: true,
            },
        });

        return {
            totalSales: aggregates._sum.grandTotal?.toNumber() || 0,
            totalVat: aggregates._sum.vatTotal?.toNumber() || 0,
            netPayableVat: aggregates._sum.vatTotal?.toNumber() || 0,
        };
    }

    async getExportData(format: string) {
        const transactions = await this.prisma.transaction.findMany({
            where: { status: TransactionStatus.FINALIZED },
            include: { items: true },
        });

        if (format === 'csv') {
            const header = 'Reference,Subtotal,VAT Total,Grand Total,Date\n';
            const rows = transactions.map(t =>
                `${t.reference},${t.subtotal},${t.vatTotal},${t.grandTotal},${t.createdAt.toISOString()}`
            ).join('\n');
            return header + rows;
        }

        return transactions; // Return raw data for other formats (placeholders)
    }
}
