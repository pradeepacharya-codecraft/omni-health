// export class CreateProductDto {
//   name!: string; //thsese fields cannot be null or undefiend
//   description!: string;
//   price!: number;
// }

import { OmitType } from '@nestjs/swagger';
import { ProductDto } from './product.dto';

export class CreateProductDto extends OmitType(ProductDto, [
  'id',
  'isDiscounted',
] as const) {}
