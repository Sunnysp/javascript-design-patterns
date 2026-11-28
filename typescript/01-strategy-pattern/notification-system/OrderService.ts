import { NotificationService } from "./NotificationService.js";
import type { Order } from "./OrderInterface.js";

export class OrderService{
    notificationService: NotificationService
    constructor(notificationService: NotificationService){
        this.notificationService = notificationService;
    }
    // ... other logics
    placeOrder(order: Order){
        console.log(`Order is placed... ${JSON.stringify(order)}`);
        console.log("Notify respetive person for the order")
        this.notificationService.notify(order);
    }
}