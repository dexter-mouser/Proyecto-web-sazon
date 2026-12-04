export const INFORMACION_NUTRICIONAL = [
  {
    id: 1,
    idReceta: 1,
    nombreReceta: 'Arroz con salchicha Ranchera',
    porcion: { descripcion: '1 plato', gramos: 350 },
    energia: { valor: 478, unidad: 'kcal', valorDiario: 2000 },
    nutrientes: [
      { id: 'proteinas', nombre: 'Proteínas', valor: 17, unidad: 'g', valorDiario: 50 },
      { id: 'grasa-total', nombre: 'Grasa total', valor: 18, unidad: 'g', valorDiario: 78 },
      { id: 'carbohidratos', nombre: 'Carbohidratos totales', valor: 62, unidad: 'g', valorDiario: 275 },
      { id: 'sodio', nombre: 'Sodio', valor: 780, unidad: 'mg', valorDiario: 2300 },
    ],
  },
]
