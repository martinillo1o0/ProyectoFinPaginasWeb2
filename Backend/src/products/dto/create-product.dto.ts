import {
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

import {
  ProductGender,
  ProductSize,
} from '../entities/product.entity';

export class CreateProductDto {

  @IsString()
  @MinLength(1)
  title!: string;

  @IsNumber()
  @IsPositive()
  price!: number;

  @IsString()
  @MinLength(1)
  description!: string;

  @IsString()
  @MinLength(1)
  slug!: string;

  @IsInt()
  @Min(0)
  stock!: number;

  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(ProductSize, { each: true })
  sizes!: ProductSize[];

  @IsEnum(ProductGender)
  gender!: ProductGender;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}