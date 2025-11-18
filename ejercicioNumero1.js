//Una estación de servicio necesita verificar si un cliente puede acceder a un descuento. 
//Si carga más de 30 litros, recibe un 5% de descuento. Ingresar la cantidad y mostrar si recibe el descuento o no.

const litersOfGasoline = 40  
const loadMore30LitersOfGasoline = 30 

if(litersOfGasoline >= loadMore30LitersOfGasoline) {
    console.log('Usted cargo: ' + litersOfGasoline + ' litros' + ' y recibe el descuento del 5%');
} else {
    console.log('Usted, no recibe el descuento'); 
}