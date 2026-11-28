import type { Notifier } from "./NotifierInterface.js";
import type { Order } from "./OrderInterface.js";

export class EmailNotification implements Notifier{
    notify(order: Order): void {
        console.log("Email notification sent for order:", order);
    }

}