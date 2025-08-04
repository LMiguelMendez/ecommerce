import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from 'src/products/entity/products.entity';
import { Repository } from 'typeorm';
import { FileUploadRepository } from './file-upload.repository';

@Injectable()
export class FileUploadService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    private readonly fileUploadRepository: FileUploadRepository,
  ) {}

  async uploadImage(file: Express.Multer.File, productId: any) {
    const product = await this.productsRepository.findOneBy({ id: productId });

    if (!product) {
      throw new NotFoundException(`Product with ID ${productId} not found.`);
    }

    const uploadResult = await this.fileUploadRepository.uploadImage(file);
    await this.productsRepository.update(productId, {
      imgUrl: uploadResult.secure_url,
    });

    const updatedProduct = await this.productsRepository.findOneBy({
      id: productId,
    });
    return updatedProduct;
  }
}
