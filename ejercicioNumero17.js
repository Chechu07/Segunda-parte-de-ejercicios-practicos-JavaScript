// Una academia guarda dos arrays: 
// let students = ["Ana", "Luis", "Carla", "Pedro"]; 
// let finalGrades = [9, 5, 8, 3]; Recorrer ambos y mostrar el nombre, la nota y "Aprobado" o "Desaprobado" según corresponda.


let students = ["Ana", "Luis", "Carla", "Pedro"]; 
let finalGrades = [9, 5, 8, 3];

let approved = 6


for(let i = 0; i < students.length; i++) {
    if(finalGrades[i] >= approved ) { 
        console.log(`Nombre del alumno: ${students[i]}, su nota final ${finalGrades[i]} Aprobado`); 
        
    } else{
        console.log(`Nombre del alumno: ${students[i]}, su nota final: ${finalGrades[i]} Desaprobado`); 
    }
}