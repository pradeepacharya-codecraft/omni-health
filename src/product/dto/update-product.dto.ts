import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {}


// It transforms it into:
// export class UpdateProductDto {
//   name?: string;
//   description?: string;
//   price?: number;
// }