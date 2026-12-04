import styles from './TablaNutricional.module.css'

export default function FilaNutriente({ nombre, valor, unidad }) {
  return (
    <tr>
      <th scope="row" className={styles.nombre}>
        {nombre}
      </th>
      <td className={styles.numero}>
        {valor} {unidad}
      </td>
    </tr>
  )
}
