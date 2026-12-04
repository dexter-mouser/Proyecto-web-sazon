import { calcularDistribucion } from '../../utils/formatoNutricional'
import styles from './TablaNutricional.module.css'

export default function DistribucionEnergia({ nutrientes = [] }) {
  const distribucion = calcularDistribucion(nutrientes)
  if (distribucion.length === 0) return null

  return (
    <div className={styles.distribucion}>
      <h3 className={styles.subtitulo}>Distribución de energía</h3>
      <ul className={styles.macros} role="list">
        {distribucion.map(({ id, nombre, porcentaje }) => (
          <li key={id}>
            <span>{nombre}</span>
            <strong>{porcentaje}%</strong>
            <progress className={`${styles.barra} ${styles[id]}`} max={100} value={porcentaje} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  )
}
