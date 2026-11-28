import { EmailNotification } from "./EmailNotification.js";
import type { Notifier } from "./NotifierInterface.js";
import type { Order } from "./OrderInterface.js";

export class NotificationService{
    private readonly notifiers: readonly Notifier[];
    constructor(notifiers: readonly Notifier[]){
        this.notifiers = notifiers;
    }

    notify(order: Order){
        for(const notifier of this.notifiers){
            try {
            notifier.notify(order);   
            } catch (error) {
                console.error(`${notifier.constructor.name} failed `, error)
            }
        }
    }
}