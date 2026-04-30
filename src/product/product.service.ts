import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductDto } from './dto/product.dto';
import { productDB, Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  create(createProductDto: CreateProductDto): ProductDto {
    const maxId = Math.max(...productDB.map((p) => p.id));
    const newProduct = new Product({
      ...createProductDto,
      id: maxId + 1,
      isDiscounted: false,
    });
    productDB.push(newProduct);
    return newProduct;
  }

  findAll() {
    return productDB;
  }

  findOne(id: number) {
    return productDB.find((p) => p.id);
  }

  update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): ProductDto | undefined {
    //undefind when the id didnt find
    const product = productDB.find((p) => p.id === id);
    if (!product) {
      return undefined;
    }
    Object.assign(product, updateProductDto); //product gets updated with the properties present in updateProductDto
    return product;
  }
  remove(id: number): ProductDto | undefined {
    const productIndex = productDB.findIndex((p) => p.id === id);
    if (productIndex === -1) {
      return undefined;
    }
    return productDB.splice(productIndex, 1)[0];
  }
}
