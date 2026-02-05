import { PhysicalProduct } from "./models/PhysicalProduct.ts";
import { DigitalProduct } from "./models/DigitalProduct.ts";
import { calculateTax } from "./utils/taxCalculator.ts";
import { Product } from "./models/Product.ts";

const myProducts: Product[] = [
    new PhysicalProduct("myProduct123", "Laptop", 1200.99, 2.5),
    new DigitalProduct("myDigitalProduct123", "Ebook", 25.95, 15),
    new PhysicalProduct("P300", "Monitor", 300.99, 6),
]

for (const product of myProducts) {
  console.log(product.displayDetails());
  console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
  console.log("-----------------------------");
}
