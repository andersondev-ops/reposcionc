let alumnosDeNuevo = [
  {nombre: "andeer", nota: 5}, 
  {nombre: "ariel", nota: 9}, 
  {nombre: "henderson", nota: 7}
];

alumnosDeNuevo.forEach(alumno => {
  console.log(`Alumno: ${alumno.nombre} - Nota: ${alumno.nota}`);
});