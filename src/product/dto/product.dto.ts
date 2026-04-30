import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDecimal,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class ProductDto {
  @IsNumber()
  @ApiProperty({
    description: 'Unique identifier for the product',
    example: 1,
  })
  id!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    description: 'Name of the product',
    example: 'Wireless Mouse',
  })
  name!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  @ApiProperty({
    description: 'Detailed description of the product',
    example: 'A high-precision wireless mouse with ergonomic design',
  })
  description!: string;

  @IsPositive()
  @ApiProperty({
    description: 'Price of the product in decimal format',
    example: 999.99,
  })
  price!: number;

  @IsBoolean()
  @ApiProperty({
    description: 'Indicates whether the product has an active discount',
    example: true,
  })
  isDiscounted!: boolean;
}
