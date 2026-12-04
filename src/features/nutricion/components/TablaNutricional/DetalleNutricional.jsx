import { usePorcionNutricional } from '../../hooks/usePorcionNutricional'
import { calcularPorcentajeDiario, escalarValor, formatearNumero, formatearPorcentaje } from '../../utils/formatoNutricional'
import DistribucionEnergia from './DistribucionEnergia'
import FilaNutriente from './FilaNutriente'
import SelectorPorcion from './SelectorPorcion'
import styles from './TablaNutricional.module.css'

export default function DetalleNutricional({ nombreReceta, porcion, opcionesPorcion = [], energia, nutrientes = [] }) {
  const seleccion = usePorcionNutricional(porcion, opcionesPorcion)
  const { factor, gramos, errorGramos, estaGuardada } = seleccion
  const calorias = escalarValor(energia.valor, factor)

  return (
    <>
      <div className={styles.encabezado}>
        <span className={styles.secundario}>
          {nombreReceta} · {porcion.descripcion} ({porcion.gramos} g)
        </span>
        <span className={styles.energia} aria-live="polite">
          <strong className={styles.energiaValor}>{formatearNumero(calorias)}</strong> {energia.unidad} ·{' '}
          {formatearPorcentaje(calcularPorcentajeDiario(calorias, energia.valorDiario))} VD
        </span>
      </div>

      <SelectorPorcion
        opciones={opcionesPorcion}
        porcionId={seleccion.porcionId}
        textoGramos={seleccion.textoGramos}
        errorGramos={errorGramos}
        onCambiarPorcion={seleccion.cambiarPorcion}
        onCambiarGramos={seleccion.cambiarGramos}
      />

      <DistribucionEnergia nutrientes={nutrientes} />

      <table className={styles['nutricion-tabla']}>
        <caption className={styles.oculto}>Valores nutricionales para {gramos} g</caption>
        <thead>
          <tr>
            <th scope="col">Nutriente</th>
            <th scope="col" className={styles.numero}>
              Cantidad
            </th>
            <th scope="col" className={styles.numero}>
              % VD*
            </th>
          </tr>
        </thead>
        <tbody>
          <FilaNutriente nombre="Energía" {...energia} valor={calorias} />
          {nutrientes.map(({ id, valor, ...nutriente }) => (
            <FilaNutriente key={id} {...nutriente} valor={escalarValor(valor, factor)} />
          ))}
        </tbody>
      </table>

      <button
        type="button"
        className={styles.boton}
        aria-pressed={estaGuardada}
        disabled={Boolean(errorGramos)}
        onClick={seleccion.alternarGuardada}
      >
        {estaGuardada ? '✓ Porción guardada · Quitar' : 'Guardar esta porción'}
      </button>

      <small className={styles.secundario}>
        * Porcentaje del valor diario para una dieta de {formatearNumero(energia.valorDiario)} kcal.
      </small>
    </>
  )
}
