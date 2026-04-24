import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './modules/common/interceptors/logging.interceptor';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist:true, // Removes properties not defined in DTO.
    forbidNonWhitelisted:true,
    transform:true

  }))
  app.useGlobalInterceptors(new LoggingInterceptor())
  app.connectMicroservice<MicroserviceOptions>({
    transport:Transport.TCP,
    options:{
      port:3001
    }
  })
  await app.startAllMicroservices()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
