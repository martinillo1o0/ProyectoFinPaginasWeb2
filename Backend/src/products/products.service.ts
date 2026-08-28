import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    private readonly usersService: UsersService,
  ) {}

  async create(
    createProductDto: CreateProductDto,
    userId: string,
  ) {
    try {
      const user = await this.usersService.findOneById(userId);

      const product = this.productRepository.create({
        ...createProductDto,
        slug: createProductDto.slug.toLowerCase().trim(),
        user,
      });

      await this.productRepository.save(product);

      return product;

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
  const { limit = 10, offset = 0 } = paginationDto;

  const [products, count] =
    await this.productRepository.findAndCount({
      take: limit,
      skip: offset,
      order: {
        title: 'ASC',
      },
    });

  return {
    count,
    pages: Math.ceil(count / limit),
    products,
  };
}

async findOne(idSlug: string) {
  let product: Product | null;

  if (idSlug.match(
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  )) {
    product = await this.productRepository.findOneBy({
      id: idSlug,
    });
  } else {
    product = await this.productRepository.findOneBy({
      slug: idSlug.toLowerCase().trim(),
    });
  }

  if (!product) {
    throw new NotFoundException(
      `Producto con id o slug "${idSlug}" no encontrado`,
    );
  }

  return product;
}

async update(
  id: string,
  updateProductDto: UpdateProductDto,
) {
  const product = await this.findOne(id);

  try {
    if (updateProductDto.slug) {
      updateProductDto.slug =
        updateProductDto.slug.toLowerCase().trim();
    }

    this.productRepository.merge(
      product,
      updateProductDto,
    );

    return await this.productRepository.save(product);

  } catch (error) {
    this.handleDBErrors(error);
  }
}

async remove(id: string) {
  const product = await this.findOne(id);

  await this.productRepository.remove(product);

  return {
    message: 'Producto eliminado correctamente',
  };
}

  private handleDBErrors(error: any): never {

    if (error.code === '23505') {
      throw new BadRequestException(
        'Ya existe un producto con esos datos',
      );
    }

    console.log(error);

    throw new InternalServerErrorException(
      'Unexpected error, check server logs',
    );
  }
}