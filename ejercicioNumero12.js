// Una tienda online tiene estos precios en el array: 
// let prices = [2500, 12000, 5300, 4800, 19999, 6200]; Mostrar solo los precios mayores a 5000

// let prices = [2500, 12000, 5300, 4800, 19999, 6200];
// let limit = 5000
// let higherPrices = []

// for(let i = 0; i < prices.length; i++) {
//     if(prices[i] > limit) {
//         higherPrices.push(prices[i])
//     }
// }
// console.log('Los precios mayores a 5000 son: ', higherPrices)

let prices = [2500, 12000, 5300, 4800, 19999, 6200];

function calculateHigherPrices() {
    const higherPrice = []

    for (let i = 0; i < prices.length; i++) {
        if(prices[i] > 5000) {
             higherPrice.push(prices[i])
        }
    }
    return higherPrice
}
calculateHigherPrices()