import { Body, Controller, Post } from '@nestjs/common';
import { VatService } from './vat.service';
import { CalculateVatDto } from './dto/calculate-vat.dto';

@Controller('vat')
export class VatController {
    constructor(private readonly vatService: VatService) { }

    @Post('calculate')
    async calculate(@Body() dto: CalculateVatDto) {
        return this.vatService.calculate(dto);
    }
}
