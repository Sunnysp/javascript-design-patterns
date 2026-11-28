import { EmailNotification } from "./EmailNotification.js";
import { NotificationService } from "./NotificationService.js";
import type { Notifier } from "./NotifierInterface.js";
import type { Order } from "./OrderInterface.js";
import { OrderService } from "./OrderService.js";
import { SmsNotification } from "./SmsNotification.js";
import { TelegramNotification } from "./TelegramNotification.js";
const orders: Order[] = [
  { orderId: 1, productName: "smart watch", seller: "Tech info", user: "test" },
];
const notifiers: Notifier[] = [
  new EmailNotification(),
  new SmsNotification(),
  new TelegramNotification(),
];
const notificationService = new NotificationService(notifiers);
const orderService = new OrderService(notificationService);
for (const order of orders) {
  orderService.placeOrder(order);
}
