import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entity/products.entity';
import { Repository } from 'typeorm';
import * as data from '../data.json';
import { Categories } from 'src/categories/entities/category.entity';
import { QueryFailedError } from 'typeorm';
import { UpdateProductDto } from './dto/products.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}

  async create(): Promise<string> {
    try {
      const categories: Categories[] = await this.categoriesRepository.find();

      if (!categories || categories.length === 0) {
        throw new NotFoundException(
          'No categories found. Cannot assign products.',
        );
      }

      const products: Products[] = data.map((element) => {
        const category: Categories | undefined = categories.find(
          (category) => element.category === category.name,
        );

        if (!category) {
          throw new BadRequestException(
            `Category '${element.category}' not found`,
          );
        }

        const newProduct = new Products();
        newProduct.name = element.name;
        newProduct.description = element.description;
        newProduct.price = element.price;
        if (element.imgUrl) {
          newProduct.imgUrl = element.imgUrl;
        }
        newProduct.stock = element.stock;
        newProduct.category = category;

        return newProduct;
      });

      await this.productsRepository.upsert(products, ['name']);

      return 'Products added successfully';
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException(
          'Invalid product data or constraint violation',
        );
      }
      throw new InternalServerErrorException('Error while creating products');
    }
  }

  async getProducts(): Promise<Products[]> {
    try {
      const products = await this.productsRepository.find({
        relations: ['category'],
      });

      if (products.length === 0) {
        throw new NotFoundException('There are no existing products');
      }

      return products;
    } catch {
      throw new InternalServerErrorException('Error fetching products');
    }
  }
  async updateProduct(id: string, dto: UpdateProductDto): Promise<Products> {
    try {
      const product = await this.productsRepository.findOne({ where: { id } });

      if (!product) {
        throw new NotFoundException(`the product with id: ${id} not found`);
      }

      if (dto.categoryId) {
        const category = await this.categoriesRepository.findOne({
          where: { id: dto.categoryId },
        });

        if (!category) {
          throw new BadRequestException(
            `the category with id: ${dto.categoryId} not found`,
          );
        }

        product.category = category;
      }

      Object.assign(product, dto);

      const updatedProduct = await this.productsRepository.save(product);

      return updatedProduct;
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException('invalid product data for the update');
      }
      throw new InternalServerErrorException('erro while updating the product');
    }
  }
}
