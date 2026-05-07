import { Controller, Get, Req } from "@nestjs/common";

@Controller("users")
export class UserController{
    @Get()
    findAll(@Req() req:any){
        console.log(req.user,req.session.secret)
        return {sth:"hello"}
    }

}