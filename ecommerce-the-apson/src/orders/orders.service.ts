import {
  NotFoundException,
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Products } from 'src/products/entity/products.entity';
import { Users } from 'src/users/entities/user.entity';
import { Orders } from './entities/orders.entity';
import { orderDetails } from './entities/orderDetails.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
    @InjectRepository(Orders)
    private readonly orderRepository: Repository<Orders>,
    @InjectRepository(orderDetails)
    private readonly orderDetailsRepository: Repository<orderDetails>,
    @InjectRepository(Products)
    private readonly ProductsRepository: Repository<Products>,
  ) {}

  async create(
    userId: string,
    products: Partial<Products[]>,
  ): Promise<Orders[]> {
    try {
      const user = await this.userRepository.findOneBy({ id: userId });
      if (!user) {
        throw new NotFoundException(`User with id ${userId} not found`);
      }

      const order = new Orders();
      order.user = user;
      order.date = new Date();

      const newOrder = await this.orderRepository.save(order);

      let total = 0;

      const ProductsDetails: Products[] = await Promise.all(
        products.map(async (productDetail) => {
          if (!productDetail?.id) {
            throw new BadRequestException('Product ID is required');
          }

          const product = await this.ProductsRepository.findOneBy({
            id: productDetail.id,
          });

          if (!product) {
            throw new NotFoundException(
              `Product with ID ${productDetail.id} not found`,
            );
          }

          if (product.stock <= 0) {
            throw new BadRequestException(
              `Product ${product.name} has no stock`,
            );
          }

          total += Number(product.price);

          await this.ProductsRepository.update(
            { id: productDetail.id },
            { stock: product.stock - 1 },
          );

          return product;
        }),
      );

      const orderDetail = new orderDetails();
      orderDetail.order = newOrder;
      orderDetail.price = Number(total.toFixed(2));
      orderDetail.products = ProductsDetails;

      await this.orderDetailsRepository.save(orderDetail);

      return await this.orderRepository.find({
        where: { id: newOrder.id },
        relations: {
          orderDetail: true,
        },
      });
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException(
          'Invalid order data or database constraint violated',
        );
      }
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occurred while creating the order',
      );
    }
  }

  async getOrderById(id: string): Promise<Orders> {
    try {
      const order = await this.orderRepository.findOne({
        where: { id },
        relations: {
          orderDetail: {
            products: true,
          },
        },
      });

      if (!order) {
        throw new NotFoundException('Order not found');
      }

      return order;
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException('Invalid order ID format');
      }
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'An error occurred while retrieving the order',
      );
    }
  }
}
