import type { Notifier } from "./NotifierInterface.js";
import type { Order } from "./OrderInterface.js";

export class SmsNotification implements Notifier{
    notify(order: Order) {
        console.log(`SMS notification sent for order: ${JSON.stringify(order)}`);
    };
    
}