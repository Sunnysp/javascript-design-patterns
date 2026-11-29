import { BogoDiscountCalculator } from "./BogoDiscountCalculator.js";
import { CheckoutService } from "./CheckoutService.js";
import { CouponCodeDiscountCalculator } from "./CouponCodeDiscountCalculator.js";
import { DiscountService } from "./DiscountService.js";
import { FlatDiscountCalculator } from "./FlatDiscountCalculator.js";
import type { Cart } from "./interfaces.js";
import { LoyaltyDiscountCalculator } from "./LoyaltyDiscountCalculator.js";
import { PercentageDiscountCalculator } from "./PercentageDiscountCalculator.js";

const cart: Cart = {
  items: [
    { productId: 1, productName: "smart watch", price: 1000, quantity: 1 },
    {
      productId: 2,
      productName: "headphone",
      price: 500,
      quantity: 2,
      isBogoEnabled: true,
    },
  ],
  total: 2000,
  user: { userId: 1, name: "test", isLoyaltyEnabled: true },
  couponCode: "DIWALI20",
};
const maxDiscount = 300;

const discountCalculators = [
  new PercentageDiscountCalculator(),
  new FlatDiscountCalculator(),
  new CouponCodeDiscountCalculator(),
  new LoyaltyDiscountCalculator(),
];

const bogoDiscountCalculators = [new BogoDiscountCalculator()];

const discountService = new DiscountService(
  discountCalculators,
  bogoDiscountCalculators,
  maxDiscount,
);
const checkoutService = new CheckoutService(discountService);
console.log(checkoutService.apply(cart));
