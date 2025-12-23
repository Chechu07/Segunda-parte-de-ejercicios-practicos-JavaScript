// Una inmobiliaria registró estos valores de alquiler en el array: 
// let rents = [120000, 150000, 98000, 130000, 175000, 110000]; Recorrer una sola vez el array y obtener el alquiler más alto y el más bajo.


// let rents = [120000, 150000, 98000, 130000, 175000, 110000];

// let higherRent = rents[0]
// let lowerRent = rents[0]

// for(let i = 0; i < rents.length; i++) {
//     if(rents[i] > higherRent) { 
//         higherRent = rents[i]
//     } else if(rents[i] < lowerRent) {
//         lowerRent = rents[i]
//     }
//  }  
// console.log('El alquiler más alto: ', higherRent)
// console.log('El alquiler más bajo: ', lowerRent)

let rents = [120000, 150000, 98000, 130000, 175000, 110000];

function tourRent() {
   let highIncome = rents[0]
   let lowIncome = rents[0]

   for (let i = 0; i < rents.length; i++) {
    if(rents[i] > highIncome) {
        highIncome = rents[i]
    }else if(rents[i] < lowIncome) {
        lowIncome = rents[i]
    }
   }
   return {
    high: highIncome,
    low: lowIncome
}
}
const result = tourRent()
console.log('La renta mas alta es;', result.high);
console.log('La renta mas baja es;', result.low);