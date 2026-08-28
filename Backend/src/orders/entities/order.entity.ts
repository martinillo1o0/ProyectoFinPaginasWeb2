import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
  Pending = 'pending',
  Paid = 'paid',
  Shipped = 'shipped',
  Delivered = 'delivered',
  Cancelled = 'cancelled',
}

@Entity('orders')
export class Order {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('float', {
    default: 0,
  })
  total!: number;

  @Column('enum', {
    enum: OrderStatus,
    default: OrderStatus.Pending,
  })
  status!: OrderStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(
    () => User,
    {
      eager: true,
    },
  )
  user!: User;

  @OneToMany(
    () => OrderItem,
    (item) => item.order,
    {
      cascade: true,
      eager: true,
    },
  )
  items!: OrderItem[];
}