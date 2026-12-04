import { useEffect, useState } from 'react'
import styles from './NutricionPage.module.css'
import { nutricionService } from './services/nutricionService'

const DEFAULT_GOALS = {
  dailyGoal: 2000,
  consumed: 1120,
}

function NutricionPage() {
  const [goals, setGoals] = useState(DEFAULT_GOALS)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadGoals() {
      try {
        const data = await nutricionService.getMetasDiarias()
        if (isActive && data) {
          setGoals({
            dailyGoal: Number(data.metaDiaria ?? data.dailyGoal ?? DEFAULT_GOALS.dailyGoal),
            consumed: Number(data.consumidoHoy ?? data.consumed ?? DEFAULT_GOALS.consumed),
          })
        }
      } catch {
        if (isActive) {
          setError('No se pudo actualizar la meta diaria. Se muestran datos de referencia.')
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadGoals()
    return () => {
      isActive = false
    }
  }, [])

  return (
    <section className={styles.module}>
      <h1>Nutrición y Perfiles</h1>
      <p>Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar.</p>

      {isLoading ? (
        <article className={styles.statusCard} role="status">Cargando meta diaria...</article>
      ) : (
        <>
          {error && <p className={styles.errorMessage} role="alert">{error}</p>}
          <article className={styles.summaryCard} aria-labelledby="calorie-summary-title">
            <div>
              <p className={styles.summaryLabel}>Resumen de calorías</p>
              <h2 id="calorie-summary-title">Meta diaria</h2>
            </div>
            <p className={styles.summaryValues}>
              <strong>{goals.dailyGoal.toLocaleString('es-CO')} kcal</strong>
              <span>Consumido hoy: {goals.consumed.toLocaleString('es-CO')} kcal</span>
            </p>
          </article>
        </>
      )}
    </section>
  )
}

export default NutricionPage
