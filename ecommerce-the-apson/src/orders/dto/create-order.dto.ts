import { ArrayNotEmpty, IsArray, IsNotEmpty } from 'class-validator';
import { Products } from 'src/products/entity/products.entity';

export class CreateOrderDto {
  @IsNotEmpty()
  userId: string;
  @IsArray()
  @ArrayNotEmpty()
  products: Partial<Products[]>;
}
