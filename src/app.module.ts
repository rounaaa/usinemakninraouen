import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MessagesModule } from './messages/messages.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './messages/message.entity';
import { ApointmentsModule } from './apointment/apointments.module';
import { ApointmentsController } from './apointment/apointments.controller';
import { Apointment } from './apointment/apointment.entity';
import { Usinemakninraouen } from './usinemakninraouen/usinemakninraouen.entity';
import { UsinemakninraouensModule } from './usinemakninraouen/usinemakninraouens.module';


@Module({
  imports: [MessagesModule,
    TypeOrmModule.forRoot({
      type: 'mongodb',
      // Option 1: Utiliser une URL complète (recommandé)
      url: process.env.MONGODB_URI || 'mongodb://localhost:27017/nestapp',
      // Option 2: Ou configurer individuellement
      // host: process.env.DB_HOST || 'localhost',
      // port: parseInt(process.env.DB_PORT) || 27017,
      // database: process.env.DB_NAME || 'nestapp',
      // username: process.env.DB_USER, // Si authentification
      // password: process.env.DB_PASS, // Si authentification
      entities: [Message, Apointment, Usinemakninraouen],
      synchronize: true, // ⚠️ Mettre à false en production
      }),
    ApointmentsModule,
    UsinemakninraouensModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
