import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';

import { PaginationDto } from '../common/dto/pagination.dto';
import { ProductsService } from '../products/products.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {

  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,

    @InjectRepository(OrderItem)
    private readonly orderItemRepository: Repository<OrderItem>,

    private readonly productsService: ProductsService,
    private readonly usersService: UsersService,
  ) {}

  async create(
    createOrderDto: CreateOrderDto,
    userId: string,
  ) {
    try {
      const user = await this.usersService.findOneById(userId);

      const orderItems: OrderItem[] = [];
      let total = 0;

      for (const itemDto of createOrderDto.items) {

        const product = await this.productsService.findOne(
          itemDto.productId,
        );

        if (product.stock < itemDto.quantity) {
          throw new BadRequestException(
            `Stock insuficiente para "${product.title}"`,
          );
        }

        await this.productsService.update(
          product.id,
          {
            stock: product.stock - itemDto.quantity,
          },
        );

        const item = this.orderItemRepository.create({
          product,
          quantity: itemDto.quantity,
          price: product.price,
        });

        orderItems.push(item);

        total += product.price * itemDto.quantity;
      }

      const order = this.orderRepository.create({
        user,
        total,
        items: orderItems,
      });

      return await this.orderRepository.save(order);

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findAll(paginationDto: PaginationDto) {
    try {
      const { limit = 10, offset = 0 } = paginationDto;

      const [orders, count] =
        await this.orderRepository.findAndCount({
          take: limit,
          skip: offset,
          order: {
            createdAt: 'DESC',
          },
        });

      return {
        count,
        pages: Math.ceil(count / limit),
        orders,
      };

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async findOne(id: string) {
    try {
      const order = await this.orderRepository.findOneBy({
        id,
      });

      if (!order) {
        throw new NotFoundException(
          `Pedido con id ${id} no encontrado`,
        );
      }

      return order;

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  async updateStatus(
    id: string,
    updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    try {
      const order = await this.findOne(id);

      order.status = updateOrderStatusDto.status;

      return await this.orderRepository.save(order);

    } catch (error) {
      this.handleDBErrors(error);
    }
  }

  private handleDBErrors(error: any): never {

    // Conserva errores controlados como 400, 401, 403 y 404
    if (error instanceof HttpException) {
      throw error;
    }

    console.log(error);

    throw new InternalServerErrorException(
      'Unexpected error, check server logs',
    );
  }
}