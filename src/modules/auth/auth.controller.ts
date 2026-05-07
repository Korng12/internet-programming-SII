import { Controller, Get, Post, Req } from '@nestjs/common';
import type  { Request } from 'express';

@Controller('auth')
export class AuthController {
    @Get('')
    getAllSessions(@Req() req: any) {
    // req.sessionStore is the actual RAM storage object
    req.sessionStore.all((err, sessions) => {
        console.log(sessions);
    });
    return "Check your server terminal!";
    }
  @Post('login')
  login(@Req() req: Request) {
    // simulate login
    req.session.user = {
      id: 1,
      username: 'kong'
    };

    return 'Logged in (session created)';
  }

  @Get('profile')
  profile(@Req() req: Request) {
    if (!req.session.user) {
      return 'No session found ❌';
    }

    return req.session.user;
  }

  @Post('logout')
  logout(@Req() req: Request) {
    req.session.destroy(() => {});
    return 'Logged out';
  }
}