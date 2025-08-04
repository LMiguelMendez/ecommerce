import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { UpdateProductDto } from './dto/products.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('seeder')
  @UseGuards(AuthGuard)
  createProducts() {
    return this.productsService.create();
  }

  @Get()
  getProducts() {
    return this.productsService.getProducts();
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  updateProduct(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.updateProduct(id, dto);
  }
}
