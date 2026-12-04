import { INFORMACION_NUTRICIONAL } from '../data/tablaNutricionalSeed'

export const tablaNutricionalService = {
  async obtenerNutricionPorReceta(idReceta) {
    const informacion = INFORMACION_NUTRICIONAL.find((item) => item.idReceta === idReceta)
    return informacion ? structuredClone(informacion) : null
  },
}
