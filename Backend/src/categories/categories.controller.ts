import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
} from '@nestjs/common';

import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';

import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Auth } from '../auth/decorators/auth.decorator';
import { ValidRoles } from '../auth/interfaces/valid-roles';

@Controller('categories')
export class CategoriesController {

    constructor(
        private readonly categoriesService: CategoriesService,
    ) { }

    @Post()
    @Auth(ValidRoles.admin)
    create(
        @Body() createCategoryDto: CreateCategoryDto,
    ) {
        return this.categoriesService.create(createCategoryDto);
    }

    @Get()
    findAll(
        @Query() paginationDto: PaginationDto,
    ) {
        return this.categoriesService.findAll(paginationDto);
    }

    @Get(':idSlug')
    findOne(
        @Param('idSlug') idSlug: string,
    ) {
        return this.categoriesService.findOne(idSlug);
    }
    @Patch(':id')
    @Auth(ValidRoles.admin)
    update(
        @Param('id') id: string,
        @Body() updateCategoryDto: UpdateCategoryDto,
    ) {
        return this.categoriesService.update(
            id,
            updateCategoryDto,
        );
    }

    @Delete(':id')
    @Auth(ValidRoles.admin)
    remove(
        @Param('id') id: string,
    ) {
        return this.categoriesService.remove(id);
    }
}