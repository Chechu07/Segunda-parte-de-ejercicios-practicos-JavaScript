// La empresa ElectroMax tiene registrados los consumos eléctricos de una semana en el array:
//  let consumptions = [320, 180, 450, 390, 210, 500, 470];
// Recorrer el array y mostrar el valor más alto y el más bajo


// let consumptions = [320, 180, 450, 390, 210, 500, 470]
// let highestValue = consumptions[0]
// let lowestValue = consumptions[0]

// for (let i = 1; i < consumptions.length; i++) {
//     if(consumptions[i] > highestValue) {
//         highestValue = consumptions[i]
//     }
//     if(consumptions[i] < lowestValue) {
//         lowestValue = consumptions[i]
//     }
// }
// console.log('El valor más alto es:', highestValue);
// console.log('El valor más bajo es:', lowestValue);

let consumptions = [320, 180, 450, 390, 210, 500, 470]

function calculateConsumption() {
    let highValue = consumptions[0]
    let lowValue = consumptions[0]

   for(let i = 1; i < consumptions.length; i++) {
    if(consumptions[i] > highValue) {
        highValue = consumptions[i]
    }
    if(consumptions[i] < lowValue) {
        lowValue = consumptions[i]
    }
   }
   return {
        max: highValue,
        min: lowValue
    }
}
const result = calculateConsumption()
console.log('El valor más alto es:', result.max)
console.log('El valor más bajo es:', result.min)
