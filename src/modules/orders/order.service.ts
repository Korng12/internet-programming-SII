import { forwardRef, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Order } from "./order.entiity";
import { Repository } from "typeorm";
import { CreateOrderDto } from "./dto/create-order.dto";
import { NotFoundError } from "rxjs";
import { NotificationsService } from "../notifications/notifications.service";
import { ClientProxy } from "@nestjs/microservices";
import { EVENT_PUBLISHER } from "../core/tokens";
type EventPublisher = { publish: (event: string, payload: any) => void };
// interface EventPublisher {
//   publish(event: string, payload: any): void;
// }
@Injectable()
export class OrderService{
    constructor(@InjectRepository(Order) private orderRepo:Repository<Order>,@Inject(EVENT_PUBLISHER) private publisher:EventPublisher ,@Inject('orders_service') private client:ClientProxy ){}
    findAll(){
        return this.orderRepo.find()
    }
    // create( dto:CreateOrderDto){
    //     // convert dto to order object first
    //     const order =this.orderRepo.create({
    //         price:dto.price
    //         // order_date:dto.order_date,
    //     })
    //     return this.orderRepo.save(order)
    // }
    // update(orderId:number,dto)
    async delete(orderId:number){
        const order =await this.orderRepo.findOne({where:{id:orderId}})
        if(!order){
            throw new NotFoundException("Not found")
        }
        await this.orderRepo.remove(order);
        return {delete:true,orderId};
    }
      create(orderDto: any) {
        this.client.emit('order_created', { order: orderDto, createdAt: new Date().toISOString() });
        // this.publisher.publish('order_created',{order:orderDto,createdAt:new Date().toDateString()})
        // this.notificationService.notify('order_created', {
        // order: orderDto,
        // });

        return { status: 'Order accepted', order: orderDto };
    }
}

