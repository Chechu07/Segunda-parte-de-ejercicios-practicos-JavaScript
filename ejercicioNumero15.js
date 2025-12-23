// Una tienda registró las ventas diarias del mes en el array: 
// let dailySales = [5000, 6200, 4800, 8000, 10000, 7500, 5300, 9000]; Calcular el promedio y luego contar cuántos días superaron ese promedio.


// let dailySales = [5000, 6200, 4800, 8000, 10000, 7500, 5300, 9000];

// let sum = 0
// let daysExceededOnAverage = 0


// for(let i = 0; i < dailySales.length; i++) {
//     sum += dailySales[i]
// }

// const average = sum / dailySales.length

// for(let i = 0; i < dailySales.length; i++) {
//     if(dailySales[i] > average) {
//         daysExceededOnAverage += 1
//     }
// }
// console.log('Los días superados en promedio fueron: ',daysExceededOnAverage);

let dailySales = [5000, 6200, 4800, 8000, 10000, 7500, 5300, 9000];

function calculateSales() {
    let sum = 0;
    let excessDays = 0;

    for (let i = 0; i < dailySales.length; i++) {
        sum += dailySales[i]
    }
    const average = sum / dailySales.length
    
    for (let i = 0; i < dailySales.length; i++) {
        if(dailySales[i] > average) {
            excessDays += 1
        }
    }
    return excessDays
}
console.log('Días superados en promedio',calculateSales())