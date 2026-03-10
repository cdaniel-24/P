let estudiantes = [
  {
    nombre: "ana",
    edad: 17,
    materias: [
      { nombre: "etica", nota: 3.2 },
      { nombre: "ingles", nota: 4.4 },
      { nombre: "frances", nota: 4.0 }
    ]
  },
  {
    nombre: "luis",
    edad: 19,
    materias: [
      { nombre: "etica", nota: 3.7 },
      { nombre: "ingles", nota: 4.1 },
      { nombre: "frances", nota: 4.8 }
    ]
  },
  {
    nombre: "carlos",
    edad: 16,
    materias: [
      { nombre: "etica", nota: 3.26 },
      { nombre: "ingles", nota: 4.3 },
      { nombre: "frances", nota: 4.1 }
    ]
  }
];

estudiantes.forEach((e) => {
  let suma = 0;

  e.materias.forEach((materia) => {
    suma += materia.nota;
  });

  let promedio = suma / e.materias.length;

  console.log(`estudiante ${e.nombre} promedio ${promedio.toFixed(2)}`);
});