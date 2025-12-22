// Una fábrica registra la cantidad de fallas por día en el array: let defects = [12, 4, 7, 2, 15, 3, 10]; 
// Mostrar la cantidad más baja de fallas.


// let defects = [12, 4, 7, 2, 15, 3, 10];
// let lowestAmount = defects[0]

// for(let i = 0; i < defects.length; i++) {
//    if(defects[i] < lowestAmount) {
//     lowestAmount = defects[i]
//    }
// }
// console.log('La cantidad mas baja de fallas es: ', lowestAmount);

let defects = [12, 4, 7, 2, 15, 3, 10];

function calculateDefects() {
  let  minimumFailures = defects[0]

  for(let i = 0; i < defects.length; i++) {
   if(defects[i] < minimumFailures) {
      minimumFailures = defects[i]
   }
  }
  return minimumFailures
}
console.log('La cantidad más baja de fallas es:', calculateDefects())