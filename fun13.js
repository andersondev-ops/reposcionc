let alumnos = [
  {nombre: "Juanga", nota: 5}, 
  {nombre: "Marira", nota: 9}, 
  {nombre: "Peddro", nota: 7}
];

let alumnoaprobado = alumnos.find(a => a.nota >= 6);
console.log(alumnoaprobado);
