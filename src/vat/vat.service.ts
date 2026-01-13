import { Injectable } from '@nestjs/common';
import { CalculateVatDto } from './dto/calculate-vat.dto';

@Injectable()
export class VatService {
    calculate(dto: CalculateVatDto) {
        let subtotal = 0;
        let vatTotal = 0;

        const processedItems = dto.items.map((item) => {
            const itemSubtotal = item.quantity * item.unitPrice;
            const itemVatAmount = itemSubtotal * item.vatRate;
            const itemTotal = itemSubtotal + itemVatAmount;

            subtotal += itemSubtotal;
            vatTotal += itemVatAmount;

            return {
                ...item,
                vatAmount: Number(itemVatAmount.toFixed(2)),
                total: Number(itemTotal.toFixed(2)),
            };
        });

        return {
            items: processedItems,
            subtotal: Number(subtotal.toFixed(2)),
            vatTotal: Number(vatTotal.toFixed(2)),
            grandTotal: Number((subtotal + vatTotal).toFixed(2)),
        };
    }
}
