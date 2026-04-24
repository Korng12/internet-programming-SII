import { forwardRef, Module } from "@nestjs/common";
import { OrderController } from "./order.controller";
import { OrderService } from "./order.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Order } from "./order.entiity";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { NotificationsModule } from "../notifications/notifications.module";
import { CoreModule } from "../core/core.module";

@Module({
    
    imports:[TypeOrmModule.forFeature([Order]),
      
       ClientsModule.register([
        {
            name:'orders_service',
            transport:Transport.TCP,
             options: {
          host: 'localhost',
          port: 3001,
        },
        }
       ]),
    //   forwardRef(()=> NotificationsModule),
      CoreModule
    ],
    providers:[OrderService],
    controllers:[OrderController],
    exports:[OrderService]
})
export class OrderModule{}