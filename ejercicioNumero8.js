// Un gimnasio registra las calorías quemadas en cada clase en el array: 
// let calories = [300, 520, 450, 290, 610, 480]; Contar cuántas clases superaron las 400 calorías.


// let calories = [300, 520, 450, 290, 610, 480];
// let classesCompletedToCalories = 0

// for(let i=0; i < calories.length; i++) {
//    if(calories[i] > 400) {
//      classesCompletedToCalories += 1
//    }
// }
// console.log('La cantidad de clases que superaron las 400 calorías fueron: ', classesCompletedToCalories);

let calories = [300, 520, 450, 290, 610, 480];

function calculateCalories() {
  let caloriasSuperadas = 0

  for (let i = 0; i < calories.length; i++) {
    if(calories[i] > 400) {
       caloriasSuperadas += 1
    }
  }
  return caloriasSuperadas
}
console.log('Clases que superaron 400 calorias',calculateCalories());