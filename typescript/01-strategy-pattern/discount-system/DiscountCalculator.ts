import type { Cart } from "./interfaces.js";

export interface DiscountCalculator {
    getDiscountAmount(cart: Cart): number;
}