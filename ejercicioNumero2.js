// Un estudio fotográfico ofrece distintos paquetes. Si el valor ingresado por el cliente es menor a 10000, se clasifica como "básico"; 
// si está entre 10000 y 20000 como "intermedio"; y si supera 20000 como "premium".

// const basicPhotographyPackage = 'Basic'
// const intermediatePhotographyPackage = 'Intermediate'
// const premiumPhotographyPackage = 'Premium'

// const enteredValue = 10000

// if(enteredValue < 10000) {
//     console.log('Usted eligio el paquete ' + basicPhotographyPackage);

// } else if(enteredValue >= 10000 && enteredValue <= 20000) {
//     console.log('Usted eligio el paquete ' + intermediatePhotographyPackage);

// } else {
//     console.log('Usted eligio el paquete ' + premiumPhotographyPackage);
// } 

function choosePackage(value) {
    if(value < 10000) {
        return 'Basic'
    }else if(value >= 10000 && value <= 20000) {
        return 'Intermedio'
    }else{
        return 'Premium'
    }
}
choosePackage(20000)