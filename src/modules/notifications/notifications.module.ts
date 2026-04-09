import { Module } from "@nestjs/common";
import { NotificationsService } from "./notifications.service";

@Module({
    imports:[],
    providers:[NotificationsService],
    controllers:[],
    exports:[NotificationsService]
})
export class NotificationsModule{
    
}