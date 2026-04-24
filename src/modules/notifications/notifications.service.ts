import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { OrderService } from '../orders/order.service';
import { EventPattern } from '@nestjs/microservices';
import { EVENT_PUBLISHER } from '../core/tokens';
type EventPublisher = { publish: (event: string, payload: any) => void };
@Injectable()
export class NotificationsService {
 constructor(
    @Inject(EVENT_PUBLISHER)
    private readonly publisher: EventPublisher,
  ) {}

  // @EventPattern('order_created')
  notify(event: string, payload: any) {
    console.log(`[NOTIFY] ${event}`, payload);
    return { ok: true };
  }
}