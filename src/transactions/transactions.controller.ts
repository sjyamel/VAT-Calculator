import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../auth/guard/jwt-auth.guard';
import { RolesGuard } from '../auth/guard/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { Role } from '../common/constants';
import { GetUser } from '../auth/decorator/get-user.decorator';

@Controller('transactions')
export class TransactionsController {
    constructor(private readonly transactionsService: TransactionsService) { }

    @Post()
    async create(@Body() dto: CreateTransactionDto, @GetUser('id') userId?: string) {
        return this.transactionsService.create(userId, dto);
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    async findAll(@Query() query) {
        return this.transactionsService.findAll(query);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard)
    async findOne(@Param('id') id: string) {
        return this.transactionsService.findOne(id);
    }

    @Post(':id/finalize')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    async finalize(@Param('id') id: string) {
        return this.transactionsService.finalize(id);
    }
}
