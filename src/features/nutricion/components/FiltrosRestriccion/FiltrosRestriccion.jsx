import { useState } from 'react'
import styles from './FiltrosRestriccion.module.css'

const RESTRICCIONES = [
  'Sin lactosa',
  'Sin gluten',
  'Bajo en sodio',
  'Vegetariano',
  'Vegano',
  'Bajo en azúcar',
]

export default function FiltrosRestriccion() {
  const [activos, setActivos] = useState([])

  function alternar(nombre) {
    if (activos.includes(nombre)) {
      setActivos(activos.filter((item) => item !== nombre))
    } else {
      setActivos([...activos, nombre])
    }
  }

  return (
    <section className={styles.filtros} aria-labelledby="titulo-filtros-restriccion">
      <h2 id="titulo-filtros-restriccion">Filtrar recetas por restricción</h2>

      <ul className={styles.listaFiltros} role="list">
        {RESTRICCIONES.map((nombre) => {
          const activo = activos.includes(nombre)

          return (
            <li key={nombre}>
              <button
                type="button"
                className={`${styles['nutricion-filtro-btn']} ${activo ? styles.activo : ''}`}
                aria-pressed={activo}
                onClick={() => alternar(nombre)}
              >
                {activo && <span aria-hidden="true">✓ </span>}
                {nombre}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
