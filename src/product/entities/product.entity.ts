export interface Iproduct{
    id:number;
    name:string;
    price:number;
    description:string;
    isDiscounted?:boolean|undefined;
}
export class Product {
    id:number;
    name:string;
    price:number;
    description:string;
    isDiscounted:boolean;

    constructor(product:Iproduct){
        this.id=product.id;
        this.name=product.name;
        this.description = product.description;
        this.price=product.price;
        this.isDiscounted=product.isDiscounted??false;
    }


}

export const productDB:Array<Product> = [
    new Product({id:1,name:"Prd1",description:"dolo",price:100,isDiscounted:false}),
    new Product({id:2,name:"Prd2",description:"dolo",price:100,isDiscounted:false}),
    new Product({id:3,name:"Prd1",description:"dolo",price:100,isDiscounted:false}),
    

]
