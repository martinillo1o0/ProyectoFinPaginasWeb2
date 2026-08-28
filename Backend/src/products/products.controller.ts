import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Request,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

import { UpdateProductDto } from './dto/update-product.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Auth } from '../auth/decorators/auth.decorator';
import { ValidRoles } from '../auth/interfaces/valid-roles';

@Controller('products')
export class ProductsController {

    constructor(
        private readonly productsService: ProductsService,
    ) { }

    @Post()
    @Auth(ValidRoles.admin)
    create(
        @Body() createProductDto: CreateProductDto,
        @Request() req: any,
    ) {
        return this.productsService.create(
            createProductDto,
            req.user.id,
        );
    }

    @Get()
    findAll(
        @Query() paginationDto: PaginationDto,
    ) {
        return this.productsService.findAll(paginationDto);
    }
    @Get(':idSlug')
    findOne(
        @Param('idSlug') idSlug: string,
    ) {
        return this.productsService.findOne(idSlug);
    }
    @Patch(':id')
    @Auth(ValidRoles.admin)
    update(
        @Param('id') id: string,
        @Body() updateProductDto: UpdateProductDto,
    ) {
        return this.productsService.update(
            id,
            updateProductDto,
        );
    }
    @Delete(':id')
@Auth(ValidRoles.admin)
remove(
  @Param('id') id: string,
) {
  return this.productsService.remove(id);
}
}