export class ProductDto extends OmitType(ProductDto,["id","isDiscounted" ]as const ){
    id:number;
    name:string;
    description:string;
    price:number;
    isDiscounted:boolean;
}