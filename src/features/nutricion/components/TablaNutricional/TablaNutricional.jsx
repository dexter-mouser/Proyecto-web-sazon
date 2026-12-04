import { useTablaNutricional } from '../../hooks/useTablaNutricional'
import DetalleNutricional from './DetalleNutricional'
import styles from './TablaNutricional.module.css'

export default function TablaNutricional({ idReceta }) {
  const { tabla, cargando, error, reintentar } = useTablaNutricional(idReceta)
  const tieneDatos = Boolean(tabla?.nutrientes?.length)

  return (
    <section className={styles.tarjeta} aria-labelledby="titulo-tabla-nutricional">
      <h2 id="titulo-tabla-nutricional">Información nutricional</h2>

      {cargando && <div role="status">Cargando información nutricional…</div>}

      {!cargando && error && (
        <div role="alert" className={styles.error}>
          <span>{error}</span>
          <button type="button" className={styles.boton} onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && !tieneDatos && <div>No hay información nutricional para mostrar.</div>}

      {!cargando && !error && tieneDatos && <DetalleNutricional key={tabla.id} {...tabla} />}
    </section>
  )
}
