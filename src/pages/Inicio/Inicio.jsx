import { Link } from "react-router";
import styles from "./Inicio.module.css";
import Clima from "../../features/clima/Clima";

const secciones = [
  { ruta: "/restaurantes", icono: "🍽️", titulo: "Restaurantes", texto: "Dónde comer cerca tuyo" },
  { ruta: "/actividades", icono: "🎭", titulo: "Actividades", texto: "Qué hacer en la zona" },
  { ruta: "/hospedaje", icono: "🛏️", titulo: "Hospedaje", texto: "Hoteles, hostels y cabañas" },
  { ruta: "/transporte", icono: "🚌", titulo: "Transporte", texto: "Colectivos y vuelos" },
  { ruta: "/emergencias", icono: "🚑", titulo: "Emergencias", texto: "Farmacias, hospitales y comisarías" },
];

function Inicio() {
  return (
    <section className={styles.inicio}>
      <h2 className={styles.titulo}>¿Qué estás buscando?</h2>
      <p className={styles.bajada}>Encontrá lo que necesitás donde estés.</p>

      <ul className={styles.grilla}>
        {secciones.map((seccion) => (
          <li key={seccion.ruta}>
            <Link to={seccion.ruta} className={styles.tarjeta}>
              <span className={styles.icono} aria-hidden="true">{seccion.icono}</span>
              <strong>{seccion.titulo}</strong>
              <span className={styles.texto}>{seccion.texto}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Clima />
    </section>
  );
}

export default Inicio;