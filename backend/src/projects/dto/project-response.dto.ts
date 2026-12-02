import { Category } from '@prisma/client';

export class ProjectResponseDto {
  id!: number;
  title!: string;
  description!: string;
  category!: Category;
  stack!: string[];
  liveUrl!: string;
  githubUrl!: string;
  featured!: boolean;
  order!: number;
  createdAt!: Date;
  updatedAt!: Date;
}
