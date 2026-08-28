import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {

  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    try {
      const category = this.categoryRepository.create({
        ...createCategoryDto,
        name: createCategoryDto.name.trim(),
        slug: createCategoryDto.slug.toLowerCase().trim(),
      });

      await this.categoryRepository.save(category);

      return category;

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
  const { limit = 10, offset = 0 } = paginationDto;

  const [categories, count] =
    await this.categoryRepository.findAndCount({
      take: limit,
      skip: offset,
      order: {
        name: 'ASC',
      },
    });

  return {
    count,
    pages: Math.ceil(count / limit),
    categories,
  };
}

async findOne(idSlug: string) {
  let category: Category | null;

  if (
    idSlug.match(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    )
  ) {
    category = await this.categoryRepository.findOneBy({
      id: idSlug,
    });
  } else {
    category = await this.categoryRepository.findOneBy({
      slug: idSlug.toLowerCase().trim(),
    });
  }

  if (!category) {
    throw new NotFoundException(
      `Categoría con id o slug "${idSlug}" no encontrada`,
    );
  }

  return category;
}

async update(
  id: string,
  updateCategoryDto: UpdateCategoryDto,
) {
  const category = await this.findOne(id);

  try {
    if (updateCategoryDto.name) {
      updateCategoryDto.name = updateCategoryDto.name.trim();
    }

    if (updateCategoryDto.slug) {
      updateCategoryDto.slug =
        updateCategoryDto.slug.toLowerCase().trim();
    }

    this.categoryRepository.merge(
      category,
      updateCategoryDto,
    );

    return await this.categoryRepository.save(category);

  } catch (error) {
    this.handleDBErrors(error);
  }
}
async remove(id: string) {
  const category = await this.findOne(id);

  await this.categoryRepository.remove(category);

  return {
    message: 'Categoría eliminada correctamente',
  };
}


  private handleDBErrors(error: any): never {
    if (error.code === '23505') {
      throw new BadRequestException(
        'Ya existe una categoría con ese nombre o slug',
      );
    }

    console.log(error);

    throw new InternalServerErrorException(
      'Unexpected error, check server logs',
    );
  }
}