import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { MessageStatus } from '@prisma/client';
import { ContactService } from './contact.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { MessageResponseDto } from './dto/message-response.dto';

// NOTE: GET /:id, PATCH /:id/status, and DELETE /:id are protected admin routes.
// They will be added with @UseGuards(JwtAuthGuard) once AuthModule is implemented.

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() dto: CreateMessageDto,
  ): Promise<{ id: number; createdAt: Date }> {
    return this.contactService.create(dto);
  }

  @Get()
  findAll(
    @Query('status') status?: MessageStatus,
  ): Promise<MessageResponseDto[]> {
    return this.contactService.findAll(status);
  }
}
