//Una estación de servicio necesita verificar si un cliente puede acceder a un descuento. 
//Si carga más de 30 litros, recibe un 5% de descuento. Ingresar la cantidad y mostrar si recibe el descuento o no.

// const litersOfGasoline = 40  
// const loadMore30LitersOfGasoline = 30 

// if(litersOfGasoline > loadMore30LitersOfGasoline) {
//     console.log('Usted cargo: ' + litersOfGasoline + ' litros' + ' y recibe el descuento del 5%');
// } else {
//     console.log('Usted, no recibe el descuento'); 
// }

// const litersOfGasoline = 40  
// const loadMore30LitersOfGasoline = 30 

// function accederDescuento () {
//     if(litersOfGasoline > loadMore30LitersOfGasoline) {
//         console.log('Usted cargo: ' + litersOfGasoline + ' litros' + ' y recibe el descuento del 5%');
//     } else {
//         console.log('Usted, no recibe el descuento'); 
// }
// }
// accederDescuento()


// function accederDescuento (litros, masDe30LGasolina) {
//     if(litros > masDe30LGasolina) {
//         console.log('Usted cargo: ' + litersOfGasoline + ' litros' + ' y recibe el descuento del 5%');
//     } else {
//         console.log('Usted, no recibe el descuento'); 
// }
// }
// accederDescuento(45, 31)

const litros = 45
const masDe30LGasolina = 32

const accederDescuento = litros > masDe30LGasolina ? 'Usted cargo: ' + litros + ' litros' + ' y recibe el descuento del 5%' : 'Usted, no recibe el descuento'
console.log(accederDescuento);