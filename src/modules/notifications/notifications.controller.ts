import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class NotificationsController {

  @EventPattern('order_created')
  handleOrderCreated(data: any) {
    console.log('[NOTIFICATION RECEIVED]');
    console.log(data);
  }

}