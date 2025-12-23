// Una escuela tiene un listado de nombres en el array: 
// let names = ["Ana", "Rodrigo", "Sol", "Maximiliano", "Luis", "Carla"];
// Mostrar solo los nombres que tengan 5 letras o más.


// let names = ["Ana", "Rodrigo", "Sol", "Maximiliano", "Luis", "Carla"];
// let filteredNames = []

// for(let i = 0; i < names.length; i++) {
//     if(names[i].length >= 5) {
//        filteredNames.push(names[i]) 
//     }
// }
//  console.log('Los nombres que contienen 5 letras o más son: ', filteredNames);

let names = ["Ana", "Rodrigo", "Sol", "Maximiliano", "Luis", "Carla"];

function filterNames() {
    const name = []

    for(let i = 0; i < names.length; i++) {
        if(names[i].length >= 5) {
            name.push(names[i])
        }
    }
    return name
}
filterNames()