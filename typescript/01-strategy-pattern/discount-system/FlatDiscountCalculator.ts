import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class FlatDiscountCalculator implements DiscountCalculator {
//   readonly #discount: number = 200;
  getDiscountAmount(cart: Cart): number {
    if (cart.total >= 3000) {
      return 200;
    } else if (cart.total >= 2000) {
      return 100;
    }
    return 0;
  }
}
