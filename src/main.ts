import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './modules/common/interceptors/logging.interceptor';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import session from 'express-session';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true, // Removes properties not defined in DTO.
    forbidNonWhitelisted:true,
    transform:true

  }))
  // app.useGlobalInterceptors(new LoggingInterceptor())
  app.connectMicroservice<MicroserviceOptions>({
    transport:Transport.TCP,
    options:{
      port:3001
    }
  })

    
app.use( session({ secret: 'my-secret', resave: false, saveUninitialized: false, cookie: { httpOnly: true, secure: false,  }, }), );
    // app.use((req: any, res: any, next: () => void) => {
    //   // req.user="hello"
    //   console.log(req.session)
    //   console.log('Global middleware triggered!');
    //   next();
      
    // });
  await app.startAllMicroservices()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
