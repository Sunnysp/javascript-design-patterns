import type { DiscountCalculator } from "./DiscountCalculator.js";
import type { Cart } from "./interfaces.js";

export class DiscountService {
  constructor(
    private readonly discountCalculators: readonly DiscountCalculator[],
    private readonly bogoDiscountCalculators: readonly DiscountCalculator[],
    private readonly maxDiscount: number,
  ) {}

  getFinalDiscount(cart: Cart) {
    let bogoDiscount = 0;
    for(const bogoDiscountCalculator of this.bogoDiscountCalculators){
      bogoDiscount += bogoDiscountCalculator.getDiscountAmount(cart)
    }
    let totalDiscount = 0;
    for (const discountCalculator of this.discountCalculators) {
      const discount = discountCalculator.getDiscountAmount(cart);
      totalDiscount += discount;
    }
    totalDiscount = Math.min(totalDiscount, this.maxDiscount);
    return totalDiscount + bogoDiscount;
  }
}
