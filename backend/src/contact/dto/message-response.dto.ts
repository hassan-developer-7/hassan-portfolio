import { MessageStatus } from '@prisma/client';

export class MessageResponseDto {
  id!: number;
  name!: string;
  email!: string;
  subject!: string;
  body!: string;
  status!: MessageStatus;
  createdAt!: Date;
}
