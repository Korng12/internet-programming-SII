import { forwardRef, Module } from "@nestjs/common";
import { NotificationsService } from "./notifications.service";
import { OrderModule } from "../orders/order.module";
import { NotificationsController } from "./notifications.controller";
import { CoreModule } from "../core/core.module";

@Module({
    imports:[ forwardRef(()=>OrderModule),CoreModule],
    providers:[NotificationsService],
    controllers:[NotificationsController],
    exports:[NotificationsService]
})
export class NotificationsModule{
    
}