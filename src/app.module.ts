import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { LoggerModule } from 'nestjs-pino';

import { AppConfigModule } from '@common/config/config.module';
import { CommonModule } from '@common/common.module';
import { RedisModule } from '@common/redis/redis.module';
import { HealthModule } from '@features/health/health.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    AppConfigModule,
    CommonModule,
    RedisModule,

    // PostgreSQL
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USERNAME'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [],
        synchronize: configService.get<string>('NODE_ENV') !== 'production',
        logging: configService.get<string>('NODE_ENV') !== 'production',
      }),
    }),

    // MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_MONGO_URL'),
      }),
    }),

    // Pino Logger
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isProduction = configService.get<string>('NODE_ENV') === 'production';
        return {
          pinoHttp: {
            ...(isProduction ? {} : {
              transport: {
                target: 'pino-pretty',
                options: { singleLine: true },
              },
            }),
            level: isProduction ? 'info' : 'debug',
          },
        };
      },
    }),

    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
