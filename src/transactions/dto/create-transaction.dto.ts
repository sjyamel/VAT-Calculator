import { IsArray, IsEnum, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { VatItemDto } from '../../vat/dto/calculate-vat.dto';

export class CreateTransactionDto {
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => VatItemDto)
    items: VatItemDto[];

    @IsString()
    @IsOptional()
    reference?: string;
}
