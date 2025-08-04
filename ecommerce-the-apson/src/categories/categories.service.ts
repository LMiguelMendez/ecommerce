import {
  Injectable,
  InternalServerErrorException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Categories } from './entities/category.entity';
import * as data from '../data.json';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}

  async addCategories(): Promise<string> {
    try {
      const categoryNames = new Set(data.map((element) => element.category));
      const categoriesArray = Array.from(categoryNames);

      if (categoriesArray.length === 0) {
        throw new BadRequestException('No categories found in data');
      }

      const categories = categoriesArray.map((category) => ({
        name: category,
      }));
      await this.categoriesRepository.upsert(categories, ['name']);

      return 'Categories added successfully';
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException(
          'Error inserting categories into database',
        );
      }
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'Unexpected error adding categories',
      );
    }
  }

  async getCategories(): Promise<Categories[]> {
    try {
      const categories = await this.categoriesRepository.find();
      if (categories.length === 0) {
        throw new NotFoundException('No categories found');
      }
      return categories;
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException(
          'Database error while fetching categories',
        );
      }
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'Unexpected error fetching categories',
      );
    }
  }

  async findOne(id: number): Promise<Categories> {
    try {
      const category = await this.categoriesRepository.findOneBy({
        id: id.toString(),
      });
      if (!category) {
        throw new NotFoundException(`Category with ID ${id} not found`);
      }
      return category;
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException('Invalid ID format');
      }
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException(
        'Unexpected error retrieving category',
      );
    }
  }
}
