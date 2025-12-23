// Una tienda tiene dos arrays relacionados:
//  let products = ["Mouse", "Teclado", "Monitor", "Auriculares"]; 
// let productPrices = [5000, 12000, 45000, 8000]; Recorrer el array de productos y mostrar "Producto: X - Precio: Y".


// let products = ["Mouse", "Teclado", "Monitor", "Auriculares"]; 
// let productPrices = [5000, 12000, 45000, 8000];

// for(let i = 0; i < products.length; i++) {
//     console.log(`Producto: ${products[i]}, Precio: ${productPrices[i]}`);
// }

let products = ["Mouse", "Teclado", "Monitor", "Auriculares"]; 
let productPrices = [5000, 12000, 45000, 8000];

function browseProducts() {
   for (let i = 0; i < products.length; i++) {
   `Producto: ${products[i]}, Precio: ${productPrices}`
  }
  return {
    product: products,
    price: productPrices
  }
}
const result = browseProducts()
console.log('Producto:', result.product, 'Precio:', result.price);

