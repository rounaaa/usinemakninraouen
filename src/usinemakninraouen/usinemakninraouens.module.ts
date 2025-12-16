import { Module } from '@nestjs/common';

import { Usinemakninraouen } from './usinemakninraouen.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsinemakninraouensController } from './usinemakninraouens.controller';
import { UsinemakninraouensService } from './usinemakninraouens.service';
import { UsinemakninraouenInterceptor } from './usinemakninraouen.interceptor';
@Module({
  imports: [TypeOrmModule.forFeature([Usinemakninraouen])],
  controllers: [UsinemakninraouensController],
  providers: [UsinemakninraouensService, UsinemakninraouenInterceptor],
})
export class UsinemakninraouensModule {}