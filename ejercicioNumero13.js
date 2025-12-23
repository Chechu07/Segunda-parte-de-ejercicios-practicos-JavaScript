// Una universidad tiene las notas finales en el array: 
// let grades = [4, 9, 7, 3, 10, 8]; Crear un nuevo array solo con las notas aprobadas (mayores o iguales a 6) y mostrarlas.


// let grades = [4, 9, 7, 3, 10, 8];
// let approvedGrades = [] 
// let gradesGreaterThanOrEqualToSix = 6 

// for(let i = 0; i < grades.length; i++) {
//     if(grades[i] >= gradesGreaterThanOrEqualToSix) {
//         approvedGrades.push(grades[i])
//     }
// }
// console.log('Las notas aprobadas son:', approvedGrades);

let grades = [4, 9, 7, 3, 10, 8];

function calculateNote() {
    const note = 6
    const approved = []

    for (let i = 0; i < grades.length; i++) {
        if(grades[i] >= note) {
           approved.push(grades[i])
        }
    }
    return approved
}
calculateNote()