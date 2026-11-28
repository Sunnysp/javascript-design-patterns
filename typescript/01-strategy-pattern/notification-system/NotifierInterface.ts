import type { Order } from "./OrderInterface.js";

export interface Notifier{
     notify: (order: Order) => void;
}