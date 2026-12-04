import FilaNutriente from './FilaNutriente'
import styles from './TablaNutricional.module.css'

export default function DetalleNutricional({ nombreReceta, porcion, energia, nutrientes = [] }) {
  return (
    <>
      <div className={styles.encabezado}>
        <span className={styles.secundario}>
          {nombreReceta} · {porcion.descripcion} ({porcion.gramos} g)
        </span>
        <span className={styles.energia}>
          <strong className={styles.energiaValor}>{energia.valor}</strong> {energia.unidad}
        </span>
      </div>

      <table className={styles['nutricion-tabla']}>
        <caption className={styles.oculto}>Valores nutricionales por porción</caption>
        <thead>
          <tr>
            <th scope="col">Nutriente</th>
            <th scope="col" className={styles.numero}>
              Cantidad
            </th>
          </tr>
        </thead>
        <tbody>
          <FilaNutriente nombre="Energía" valor={energia.valor} unidad={energia.unidad} />
          {nutrientes.map(({ id, nombre, valor, unidad }) => (
            <FilaNutriente key={id} nombre={nombre} valor={valor} unidad={unidad} />
          ))}
        </tbody>
      </table>
    </>
  )
}
