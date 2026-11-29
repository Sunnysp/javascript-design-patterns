import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class LoyaltyDiscountCalculator implements DiscountCalculator {
    getDiscountAmount(cart: Cart): number {
        if (cart.user.isLoyaltyEnabled) {
            return cart.total * (5 / 100)
        }
        return 0;
    }

}