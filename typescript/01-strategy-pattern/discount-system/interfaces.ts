export type CartItem = {
    productId: number;
    productName: string;
    price: number;
    quantity: number;
    isBogoEnabled?: boolean;
}

export type User = {
    userId: number;
    name: string;
    isLoyaltyEnabled: boolean;
}

export type Cart = { items: CartItem[], user: User, couponCode?: string, total: number }