// src/app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CountersModule } from './counters/counters.module';
import { TagsModule } from './tags/tags.module';
import { HealthModule } from './health/health.module';
import { InteractionsController } from './interactions/interactions.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    CountersModule,
    TagsModule,
    HealthModule,
  ],
  controllers: [AppController, InteractionsController],
  providers: [AppService],
})
export class AppModule {}
