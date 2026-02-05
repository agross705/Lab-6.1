import {Product} from "./Product.ts"

export class PhysicalProduct extends Product {
  
    weight: number;
    
    constructor(sku: string, name: string, price: number, weight: number){
    super(sku, name, price);
    this.weight = weight;
    }
    get formattedWeight(): string {
    return `${this.weight} kg`;
  }
    getPriceWithTax(): number {
    return this.price * 0.10 + this.price;
}}