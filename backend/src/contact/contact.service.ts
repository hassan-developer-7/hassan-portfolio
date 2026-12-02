import { Injectable, NotFoundException } from '@nestjs/common';
import { MessageStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { MessageResponseDto } from './dto/message-response.dto';

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMessageDto): Promise<{ id: number; createdAt: Date }> {
    const message = await this.prisma.contactMessage.create({ data: dto });
    return { id: message.id, createdAt: message.createdAt };
  }

  async findAll(status?: MessageStatus): Promise<MessageResponseDto[]> {
    return this.prisma.contactMessage.findMany({
      where:   status !== undefined ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number): Promise<MessageResponseDto> {
    const message = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!message) throw new NotFoundException(`Message #${id} not found`);
    return message;
  }
}
