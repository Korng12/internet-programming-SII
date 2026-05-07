import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { CoreModule } from './modules/core/core.module';
import { User } from './modules/users/user.entity';
import { UserModule } from './modules/users/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path'; 
import { GraphqlModule } from './modules/graphql/graph.module';
import { Product } from './modules/product/product.entity';
import { Category } from './modules/category/category.entity';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      typePaths: ['./**/*.graphql'],
      // autoSchemaFile: join(process.cwd(), 'src/schema.gql'),  // 🔥 important for Code First
      playground: true,
    }),
    GraphqlModule,

    ConfigModule.forRoot({
      isGlobal:true
    }),
    UserModule,
    AuthModule,

    TypeOrmModule.forRoot({
              type: 'postgres',
              host: 'localhost',
              port: 5432,
              username: 'postgres',
              password: '123321',
              database: 'graphql',
              entities: [User,Product,Category],
              synchronize: true,
          }),

    CoreModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule  {
  // configure(consumer: MiddlewareConsumer) {
  //   consumer
  //     .apply(LoggerMiddleware) // The middleware to apply
  //     .forRoutes('receipts');     // The routes to apply it to
  // }
}

