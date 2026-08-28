import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from '../users/entities/user.entity';
import { Category } from '../categories/entities/category.entity';
import {
  Product,
  ProductGender,
  ProductSize,
} from '../products/entities/product.entity';

@Injectable()
export class SeedService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async runSeed() {

    // =========================
    // USUARIO ADMIN
    // =========================

    let admin = await this.userRepository.findOne({
      where: {
        email: 'admin@tienda.com',
      },
    });

    if (!admin) {
      admin = this.userRepository.create({
        email: 'admin@tienda.com',
        password: bcrypt.hashSync('Admin123', 10),
        fullName: 'Administrador Tienda',
        isActive: true,
        roles: ['admin'],
      });

      await this.userRepository.save(admin);
    }

    // =========================
    // USUARIO NORMAL
    // =========================

    const normalUser = await this.userRepository.findOne({
      where: {
        email: 'usuario@tienda.com',
      },
    });

    if (!normalUser) {
      const user = this.userRepository.create({
        email: 'usuario@tienda.com',
        password: bcrypt.hashSync('Usuario123', 10),
        fullName: 'Usuario Tienda',
        isActive: true,
        roles: ['user'],
      });

      await this.userRepository.save(user);
    }

    // =========================
    // CATEGORÍAS
    // =========================

    const categories = [
      {
        name: 'Playeras',
        slug: 'playeras',
        description: 'Playeras y camisetas',
      },
      {
        name: 'Sudaderas',
        slug: 'sudaderas',
        description: 'Sudaderas y prendas abrigadoras',
      },
      {
        name: 'Accesorios',
        slug: 'accesorios',
        description: 'Accesorios para complementar tu estilo',
      },
      {
        name: 'Tenis',
        slug: 'tenis',
        description: 'Calzado casual y deportivo',
      },
    ];

    for (const categoryData of categories) {

      const exists = await this.categoryRepository.findOne({
        where: {
          slug: categoryData.slug,
        },
      });

      if (!exists) {
        const category =
          this.categoryRepository.create(categoryData);

        await this.categoryRepository.save(category);
      }
    }

    // =========================
    // PRODUCTOS
    // =========================

    const products = [
      {
        title: 'Playera Negra Classic',
        price: 499,
        description:
          'Playera negra de algodón para uso casual',
        slug: 'playera-negra-classic',
        stock: 25,
        sizes: [
          ProductSize.S,
          ProductSize.M,
          ProductSize.L,
          ProductSize.XL,
        ],
        gender: ProductGender.Men,
        tags: ['playera', 'negra', 'casual'],
        images: ['playera-negra-1.jpg'],
      },
      {
        title: 'Sudadera Gris',
        price: 799,
        description:
          'Sudadera gris de algodón',
        slug: 'sudadera-gris-seed',
        stock: 15,
        sizes: [
          ProductSize.S,
          ProductSize.M,
          ProductSize.L,
          ProductSize.XL,
        ],
        gender: ProductGender.Unisex,
        tags: ['sudadera', 'gris'],
        images: ['sudadera-gris-1.jpg'],
      },
      {
        title: 'Playera Blanca Essential',
        price: 449,
        description:
          'Playera blanca básica de algodón',
        slug: 'playera-blanca-essential',
        stock: 30,
        sizes: [
          ProductSize.XS,
          ProductSize.S,
          ProductSize.M,
          ProductSize.L,
        ],
        gender: ProductGender.Unisex,
        tags: ['playera', 'blanca', 'basica'],
        images: ['playera-blanca-1.jpg'],
      },
      {
        title: 'Sudadera Rosa',
        price: 849,
        description:
          'Sudadera rosa de corte casual',
        slug: 'sudadera-rosa',
        stock: 12,
        sizes: [
          ProductSize.S,
          ProductSize.M,
          ProductSize.L,
        ],
        gender: ProductGender.Women,
        tags: ['sudadera', 'rosa'],
        images: ['sudadera-rosa-1.jpg'],
      },
    ];

    for (const productData of products) {

      const exists = await this.productRepository.findOne({
        where: {
          slug: productData.slug,
        },
      });

      if (!exists) {
        const product =
          this.productRepository.create({
            ...productData,
            user: admin,
          });

        await this.productRepository.save(product);
      }
    }

    return {
      message: 'Seed ejecutado correctamente',
    };
  }
}