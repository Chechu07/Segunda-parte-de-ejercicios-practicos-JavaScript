// Una panadería registra la cantidad de facturas vendidas cada día en el array: 
// let sales = [120, 140, 90, 200, 175, 160]; Calcular el promedio de ventas.


// let sales = [120, 140, 90, 200, 175, 160]; 
// let sum = 0

// for(let i = 0; i < sales.length; i++) {
//     sum += sales[i]
// }

// const average = Math.floor(sum / sales.length)
// console.log('El promedio de ventas es de: ', average, ' facturas vendidas');


let sales = [120, 140, 90, 200, 175, 160]; 
 
function calculateSales() {
    let sum = 0

    for(let i = 0; i < sales.length; i++) {
        sum += sales[i]
    }
    return Math.floor(sum / sales.length)
}
calculateSales()