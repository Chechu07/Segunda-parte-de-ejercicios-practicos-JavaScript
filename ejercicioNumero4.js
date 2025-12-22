// Un hospital quiere identificar prioridades según la edad. 
// Si la persona tiene 65 o más, es "prioridad alta"; si tiene entre 18 y 64, "prioridad normal"; si es menor de 18, "prioridad niño".

// const priorityForTallPerson = 'High priority'
// const priorityForNormalPerson = 'Normal priority'
// const priorityForMinor = 'Child priority'

// const ageOfThePerson = 20

// if(ageOfThePerson >= 65) {
//     console.log('You are ' + priorityForTallPerson);
    
// } else if(ageOfThePerson >= 18 && ageOfThePerson <= 64) {
//     console.log('You are ' + priorityForNormalPerson);
// } else {
//     console.log('You are ' + priorityForMinor); 
// }

function prioritizeAge(age) {
  if(age >= 65) {
    return 'Prioridad alta'
  }else if(age >= 18 && age <= 64) {
    return 'Prioridad normal'
  }else{
    return 'Prioridad niño'
  }
}
prioritizeAge(25)