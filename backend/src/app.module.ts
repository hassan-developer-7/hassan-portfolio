import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports:     [PrismaModule, ProjectsModule, ContactModule],
  controllers: [],
  providers:   [],
})
export class AppModule {}
