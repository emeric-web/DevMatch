import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module'
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { MissionsModule } from './modules/missions/missions.module';
import { ApplicationsModule } from './modules/applications/applications.module';
import { MessagesModule } from './modules/messages/messages.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, MissionsModule, ApplicationsModule, MessagesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
