import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // console.log(context.getHandler())
    // const req = context.switchToHttp().getRequest<Request & { headers: any }>();
    // // console.log(req)
    // // console.log(context.switchToHttp().getRequest().headers)
    // // console.log(context.switchToHttp().getResponse())
    // const apiKey = req.headers['x-api-key'];
    
    // if (!apiKey || apiKey !== process.env.API_KEY) {
    //   throw new UnauthorizedException('Invalid API key');
    // }
    // return true;
      // 1. Get the request object (inherited from ArgumentsHost)
    const request = context.switchToHttp().getRequest();

    // 2. See which controller/method we are in (unique to ExecutionContext)
    const controllerName = context.getClass().name;
    const methodName = context.getHandler().name;

    console.log(`Heading to: ${controllerName} > ${methodName}`);
    return true;
  }
}