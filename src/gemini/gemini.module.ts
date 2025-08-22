import { Module } from '@nestjs/common'
import { GeminiService } from './gemini.service'
import { SchedulingModule } from '../scheduling/scheduling.module'
import { RedisModule } from '../common/redis.module'

@Module({
  imports: [SchedulingModule, RedisModule],
  providers: [GeminiService],
  exports: [GeminiService],
})
export class GeminiModule {}