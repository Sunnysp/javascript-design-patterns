// BOGO => BUY 1 GET 1

import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class BogoDiscountCalculator implements DiscountCalculator {
    getDiscountAmount(cart: Cart): number {
        let bogoDiscount = 0;
        for (const item of cart.items) {
            if (item.isBogoEnabled) {
                bogoDiscount += item.price * Math.floor(item.quantity / 2)
            }
        }
        return bogoDiscount
    }

}