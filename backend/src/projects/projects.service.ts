import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectResponseDto } from './dto/project-response.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters: {
    category?: Category;
    featured?: boolean;
  }): Promise<ProjectResponseDto[]> {
    const where: { category?: Category; featured?: boolean } = {};
    if (filters.category !== undefined) where.category = filters.category;
    if (filters.featured !== undefined) where.featured = filters.featured;

    return this.prisma.project.findMany({
      where,
      orderBy: [{ featured: 'desc' }, { order: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number): Promise<ProjectResponseDto> {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException(`Project #${id} not found`);
    return project;
  }

  async create(dto: CreateProjectDto): Promise<ProjectResponseDto> {
    return this.prisma.project.create({
      data: { ...dto, liveUrl: dto.liveUrl ?? '' },
    });
  }

  async update(id: number, dto: UpdateProjectDto): Promise<ProjectResponseDto> {
    await this.findOne(id);
    return this.prisma.project.update({
      where: { id },
      data:  dto.liveUrl === undefined ? dto : { ...dto, liveUrl: dto.liveUrl ?? '' },
    });
  }

  async remove(id: number): Promise<ProjectResponseDto> {
    await this.findOne(id);
    return this.prisma.project.delete({ where: { id } });
  }
}
