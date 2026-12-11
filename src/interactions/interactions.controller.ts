import {
  Body, Controller, ForbiddenException, Headers, HttpCode, HttpException,
  HttpStatus, Post,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IsIn } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';

const events = [
  'guest_counter_created', 'guest_result_copied', 'guest_save_clicked',
  'google_sign_in_completed', 'google_sign_in_failed', 'counter_saved',
  'guest_counter_saved', 'first_counter_saved_in_browser',
  'week_one_return_in_browser', 'shared_counter_create_clicked',
  'shared_counter_link_copied',
] as const;

class CreateInteractionDto {
  @IsIn(events)
  event: typeof events[number];
}

@Controller('interactions')
export class InteractionsController {
  private windowStarted = 0;
  private requestsInWindow = 0;

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.NO_CONTENT)
  async record(@Body() { event }: CreateInteractionDto, @Headers('origin') origin?: string) {
    if (!origin || origin !== this.config.get<string>('FRONTEND_BASE_URL')) {
      throw new ForbiddenException();
    }

    const now = Date.now();
    if (now - this.windowStarted >= 60_000) {
      this.windowStarted = now;
      this.requestsInWindow = 0;
    }
    if (this.requestsInWindow >= 300) {
      throw new HttpException('Too many interaction events', HttpStatus.TOO_MANY_REQUESTS);
    }
    this.requestsInWindow += 1;

    await this.prisma.$executeRaw`
      INSERT INTO "product_interactions" ("day", "event", "total")
      VALUES (timezone('UTC', CURRENT_TIMESTAMP)::date, ${event}, 1)
      ON CONFLICT ("day", "event") DO UPDATE
      SET "total" = "product_interactions"."total" + 1
    `;
  }
}
