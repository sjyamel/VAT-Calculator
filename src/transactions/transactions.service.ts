import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { VatService } from '../vat/vat.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionStatus } from '../common/constants';
import { randomUUID } from 'crypto';

@Injectable()
export class TransactionsService {
    constructor(
        private prisma: PrismaService,
        private vatService: VatService,
    ) { }

    async create(userId: string | undefined, dto: CreateTransactionDto) {
        const calculation = this.vatService.calculate({ items: dto.items });
        const reference = dto.reference || `TRX-${randomUUID().split('-')[0].toUpperCase()}`;

        return this.prisma.transaction.create({
            data: {
                reference,
                subtotal: calculation.subtotal,
                vatTotal: calculation.vatTotal,
                grandTotal: calculation.grandTotal,
                status: TransactionStatus.DRAFT,
                createdById: userId,
                items: {
                    create: dto.items.map((item) => {
                        const itemSubtotal = item.quantity * item.unitPrice;
                        const itemVatAmount = itemSubtotal * item.vatRate;
                        return {
                            description: item.description,
                            quantity: item.quantity,
                            unitPrice: item.unitPrice,
                            vatRate: item.vatRate,
                            vatAmount: itemVatAmount,
                            total: itemSubtotal + itemVatAmount,
                        };
                    }),
                },
            },
            include: {
                items: true,
            },
        });
    }

    async findAll(query: any) {
        const { status, fromDate, toDate, page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;

        const where: any = {};
        if (status) where.status = status;
        if (fromDate || toDate) {
            where.createdAt = {};
            if (fromDate) where.createdAt.gte = new Date(fromDate);
            if (toDate) where.createdAt.lte = new Date(toDate);
        }

        const [items, total] = await Promise.all([
            this.prisma.transaction.findMany({
                where,
                skip: Number(skip),
                take: Number(limit),
                orderBy: { createdAt: 'desc' },
                include: { items: true },
            }),
            this.prisma.transaction.count({ where }),
        ]);

        return {
            items,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const transaction = await this.prisma.transaction.findUnique({
            where: { id },
            include: { items: true, createdBy: true },
        });

        if (!transaction) {
            throw new NotFoundException('Transaction not found');
        }

        return transaction;
    }

    async finalize(id: string) {
        const transaction = await this.findOne(id);

        if (transaction.status === TransactionStatus.FINALIZED) {
            return transaction;
        }

        return this.prisma.transaction.update({
            where: { id },
            data: { status: TransactionStatus.FINALIZED },
        });
    }
}
