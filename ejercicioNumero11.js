// Una empresa tiene la lista de empleados activos en el array: 
// let employees = ["Lucia", "Carlos", "Marina", "Pedro", "Javier"]; Ingresar un nombre y verificar si está en el array.


// let employees = ["Lucia", "Carlos", "Marina", "Pedro", "Javier"];
// let activeEmployee = 'Carlos'

// if(employees.includes(activeEmployee)) {
//     console.log(`${activeEmployee}, si está en el array, es un empleado activo`);
    
// } else {
//     console.log(`${activeEmployee}, no está en el array, no es un empleado activo`);  
// }

let employees = ["Lucia", "Carlos", "Marina", "Pedro", "Javier"];

function verifyEmployees(employee) {
   if(employees.includes(employee)) {
    return 'Empleado activo'
   }else {
    return 'Empleado NO activo'
   }
}
verifyEmployees('Pedro')