// Un complejo deportivo registra la cantidad de pasos diarios en el array:
//  let steps = [4300, 8200, 12000, 5000, 3000, 11000, 9000, 4500, 10000]; 
// Calcular el total, el promedio, cuántos días superaron 10000 pasos y cuál fue el valor máximo y mínimo del mes


let steps = [4300, 8200, 12000, 5000, 3000, 11000, 9000, 4500, 10000];
let totalSteps = 0

let maximumMonth = steps[0]
let minimumMonth = steps[0]
let stepsTaken = 10000
let dayCounter = 0
 

for(let i = 0; i < steps.length; i++) {
   totalSteps   += steps[i] 

if(steps[i] > maximumMonth) {
    maximumMonth = steps[i] 
} 
if(steps[i] < minimumMonth) {
    minimumMonth = steps[i] 
}
if(steps[i] > stepsTaken) { 
    dayCounter += 1
}
}
const average = Math.floor(totalSteps / steps.length)

console.log('Total de paso', totalSteps);
console.log('Promedio ', average);
console.log('Contador de dias ',dayCounter)
console.log('Maximo mes ', maximumMonth);
console.log('Minimo mes ', minimumMonth);

