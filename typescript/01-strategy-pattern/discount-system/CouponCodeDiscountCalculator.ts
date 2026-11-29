import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class CouponCodeDiscountCalculator implements DiscountCalculator {
    getDiscountAmount(cart: Cart): number {
        if (cart.couponCode === 'DIWALI20') {
            return cart.total * (20 / 100)
        }
        return 0
    }

}