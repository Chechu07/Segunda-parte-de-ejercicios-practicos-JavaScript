// Una escuela necesita validar si un alumno promociona: debe tener nota mayor o igual a 7 y asistencia mayor al 80%. 
// Ingresar ambos valores y mostrar si promociona

const studentNote = 7
const assistance = 85

if(studentNote >= 7 && assistance > 80) {
    console.log('Alumno promocionado');
    
} else {
    console.log('Alumno no promocionado');
}