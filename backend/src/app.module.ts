import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ProjectsModule } from './projects/projects.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports:     [PrismaModule, AuthModule, ProjectsModule, ContactModule],
  controllers: [],
  providers:   [],
})
export class AppModule {}
