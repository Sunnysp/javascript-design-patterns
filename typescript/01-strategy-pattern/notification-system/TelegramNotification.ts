import type { Notifier } from "./NotifierInterface.js";
import type { Order } from "./OrderInterface.js";

export class TelegramNotification implements Notifier{
    notify(order: Order){
        console.log(`Telegram notification: New order received: ${JSON.stringify(order)}`);
    };
}