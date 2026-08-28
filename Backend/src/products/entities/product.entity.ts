import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';

export enum ProductGender {
  Kid = 'kid',
  Men = 'men',
  Unisex = 'unisex',
  Women = 'women',
}

export enum ProductSize {
  L = 'L',
  M = 'M',
  S = 'S',
  XL = 'XL',
  XS = 'XS',
  XXL = 'XXL',
}

@Entity('products')
export class Product {

  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('varchar', {
    length: 255,
  })
  title!: string;

  @Column('float')
  price!: number;

  @Column('text')
  description!: string;

  @Column('varchar', {
    length: 255,
    unique: true,
  })
  slug!: string;

  @Column('int', {
    default: 0,
  })
  stock!: number;

  @Column('enum', {
    enum: ProductSize,
    array: true,
  })
  sizes!: ProductSize[];

  @Column('enum', {
    enum: ProductGender,
  })
  gender!: ProductGender;

  @Column('text', {
    array: true,
    default: [],
  })
  tags!: string[];

  @Column('text', {
    array: true,
    default: [],
  })
  images!: string[];

  @ManyToOne(
    () => User,
    {
      eager: true,
    },
  )
  user!: User;
}