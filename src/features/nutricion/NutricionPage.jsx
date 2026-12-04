import styles from './NutricionPage.module.css'
import PerfilAlimentario from './components/PerfilAlimentario/PerfilAlimentario'
import ConfiguracionNutricional from './components/ConfiguracionNutricional/ConfiguracionNutricional'
import AnalisisNutricional from './components/AnalisisNutricional/AnalisisNutricional'

// Asignación de HU del equipo de nutrición:
// SP — HU 4.1.1
// SP — HU 4.1.2
// SP — HU 4.1.3
// JCVE — HU 4.2.1
// JCVE — HU 4.2.2
// JCVE — HU 4.2.3
// JMBG — HU 4.3.1
// JMBG — HU 4.3.2
// JMBG — HU 4.3.3
import FiltrosRestriccion from './components/FiltrosRestriccion/FiltrosRestriccion'
// JDVM — HU 4.5.1
// JDVM — HU 4.5.2
// JDVM — HU 4.5.3
function NutricionPage() {
  return (
    <section className={styles.module}>
      <h1>Nutrición y Perfiles</h1>
      <p>Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar.</p>
      <PerfilAlimentario />
      <AnalisisNutricional idReceta={1} />
      <ConfiguracionNutricional />
      <FiltrosRestriccion />
    </section>
  )
}

export default NutricionPage
