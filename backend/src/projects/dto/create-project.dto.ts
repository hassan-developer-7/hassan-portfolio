import {
  IsString,
  IsEnum,
  IsArray,
  IsUrl,
  IsBoolean,
  IsInt,
  IsOptional,
  MinLength,
  MaxLength,
  ArrayMinSize,
  Min,
} from 'class-validator';
import { Category } from '@prisma/client';

export class CreateProjectDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  title!: string;

  @IsString()
  @MinLength(10)
  description!: string;

  @IsEnum(Category)
  category!: Category;

  @IsArray()
  @IsString({ each: true })
  @ArrayMinSize(1)
  stack!: string[];

  @IsUrl({}, { each: false })
  @IsOptional()
  liveUrl?: string;

  @IsUrl()
  githubUrl!: string;

  @IsBoolean()
  @IsOptional()
  featured?: boolean;

  @IsInt()
  @Min(0)
  @IsOptional()
  order?: number;
}
