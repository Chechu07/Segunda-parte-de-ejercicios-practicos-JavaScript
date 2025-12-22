// Un servicio de transporte cobra un valor extra si el equipaje pesa más de 20 kg.
//  Ingresar el peso y mostrar "Equipaje normal" o "Cargo adicional".


// const baggageWeight = 25

// if(baggageWeight <= 20) {
//     console.log('Equipaje normal');
    
// } else{
//     console.log('Cargo adicional'); 
// }

function calculateLuggage(weight) {
  if(weight <= 20) {
    return 'Equipaje normal'
  }else {
    return 'Equipaje adicional'
  }
}
calculateLuggage(21)