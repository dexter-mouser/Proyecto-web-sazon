import { useEffect, useState } from 'react'
import { recetasFiltroService } from '../services/recetasFiltroService'

export function useRecetasFiltradas(activos) {
  const [recetas, setRecetas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let vigente = true

    async function cargarRecetas() {
      try {
        const resultado = await recetasFiltroService.obtenerRecetasPorRestricciones(activos)
        if (vigente) {
          setRecetas(resultado)
          setError('')
        }
      } catch {
        if (vigente) setError('No se pudieron cargar las recetas.')
      } finally {
        if (vigente) setCargando(false)
      }
    }

    cargarRecetas()
    return () => {
      vigente = false
    }
  }, [activos])

  return { recetas, cargando, error }
}
