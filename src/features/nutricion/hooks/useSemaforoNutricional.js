import { useEffect, useState } from 'react'
import { semaforoService } from '../services/semaforoService'

export function useSemaforoNutricional(idReceta) {
  const [semaforo, setSemaforo] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarSemaforo() {
      try {
        const resultado = await semaforoService.obtenerSemaforoPorReceta(idReceta)
        if (vigente) setSemaforo(resultado)
      } catch {
        if (vigente) setError('No se pudo calcular el semáforo nutricional.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarSemaforo()
    return () => {
      vigente = false
    }
  }, [idReceta])

  return { semaforo, cargando, error }
}