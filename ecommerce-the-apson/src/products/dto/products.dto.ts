import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsNumber,
  IsInt,
  IsUUID,
  Min,
  MaxLength,
  IsPositive,
} from 'class-validator';

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsNumber(
    { allowNaN: false },
    { message: 'El precio debe ser un número válido' },
  )
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsInt({ message: 'El stock debe ser un número entero' })
  @Min(0)
  stock?: number;

  @IsOptional()
  @IsString()
  imgUrl?: string;

  @IsOptional()
  @IsUUID('4', { message: 'El ID de categoría debe ser un UUID válido' })
  categoryId?: string;
}
