export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  isDiscounted?: boolean;
}

export class Product {
  id: number;
  name: string;
  price: number;
  description: string;
  isDiscounted: boolean;

  constructor(product: IProduct) {
    this.id = product.id;
    this.name = product.name;
    this.price = product.price;
    this.description = product.description;

    this.isDiscounted = product.isDiscounted ?? false;
  }
}
export const productDB: Array<any> = [
  new Product({
    id: 1,
    name: 'Laptop',
    price: 50000,
    description: 'Gaming laptop',
    isDiscounted: false,
  }),
  new Product({
    id: 2,
    name: 'Phone',
    price: 20000,
    description: 'Smartphone',
    isDiscounted: true,
  }),
  new Product({
    id: 3,
    name: 'Headphones',
    price: 3000,
    description: 'Wireless headphones',
    isDiscounted: false,
  }),
];
