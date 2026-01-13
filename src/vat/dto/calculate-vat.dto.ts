import { IsArray, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class VatItemDto {
    @IsString()
    description: string;

    @IsNumber()
    quantity: number;

    @IsNumber()
    unitPrice: number;

    @IsNumber()
    vatRate: number;
}

export class CalculateVatDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => VatItemDto)
    items: VatItemDto[];
}
