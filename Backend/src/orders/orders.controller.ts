import {
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Request,
} from '@nestjs/common';

import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { PaginationDto } from '../common/dto/pagination.dto';
import { Auth } from '../auth/decorators/auth.decorator';
import { ValidRoles } from '../auth/interfaces/valid-roles';

@Controller('orders')
export class OrdersController {

    constructor(
        private readonly ordersService: OrdersService,
    ) { }

    @Post()
    @Auth(ValidRoles.user, ValidRoles.admin)
    create(
        @Body() createOrderDto: CreateOrderDto,
        @Request() req: any,
    ) {
        return this.ordersService.create(
            createOrderDto,
            req.user.id,
        );
    }
    @Get()
    @Auth(ValidRoles.admin)
    findAll(
        @Query() paginationDto: PaginationDto,
    ) {
        return this.ordersService.findAll(paginationDto);
    }
    @Get(':id')
    @Auth(ValidRoles.admin)
    findOne(
        @Param('id') id: string,
    ) {
        return this.ordersService.findOne(id);
    }

    @Patch(':id/status')
    @Auth(ValidRoles.admin)
    updateStatus(
        @Param('id') id: string,
        @Body() updateOrderStatusDto: UpdateOrderStatusDto,
    ) {
        return this.ordersService.updateStatus(
            id,
            updateOrderStatusDto,
        );
    }
}