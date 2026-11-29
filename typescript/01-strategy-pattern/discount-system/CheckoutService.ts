import type { DiscountService } from "./DiscountService.js";
import type { Cart } from "./interfaces.js";

export class CheckoutService {
    constructor(private readonly discountService: DiscountService) { }
    apply(cart: Cart) {
        let finalDiscount = this.discountService.getFinalDiscount(cart)
        return cart.total - finalDiscount;
    }
}