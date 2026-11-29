import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class PercentageDiscountCalculator implements DiscountCalculator {
  // readonly #discount = 10;
  getDiscountAmount(cart: Cart): number {
    if (cart.total >= 2000) {
      return cart.total * (10 / 100);
    } else if (cart.total >= 1000) {
      return cart.total * (5 / 100);
    }
    return 0;
  }
}
