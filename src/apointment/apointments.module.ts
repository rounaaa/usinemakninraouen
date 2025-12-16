import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApointmentsService } from './apointments.service';
import { ApointmentsController } from './apointments.controller';
import { Apointment } from './apointment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Apointment])],
  controllers: [ApointmentsController],
  providers: [ApointmentsService],
})
export class ApointmentsModule {}