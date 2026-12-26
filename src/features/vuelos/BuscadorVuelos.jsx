import { useState } from 'react'
import styles from './BuscadorVuelos.module.css'

const ciudades = {
    ROS: ['Rosario', 'rosario'],
    BUE: ['Buenos Aires', 'buenos_aires'],
    COR: ['Córdoba', 'cordoba'],
    MDZ: ['Mendoza', 'mendoza'],
    SLA: ['Salta', 'salta'],
    BRC: ['Bariloche', 'bariloche'],
    IGR: ['Iguazú', 'iguazu'],
    USH: ['Ushuaia', 'ushuaia'],
}
const tipos = { idaVuelta: 'Ida/Vuelta', ida: 'Ida', multi: 'Multidestino' }

function Ciudad({ etiqueta, valor, onChange }) {
    return (
        <label className={styles.campo}>
            <span>{etiqueta}</span>
            <select value={valor} onChange={(e) => onChange(e.target.value)}>
                {Object.entries(ciudades).map(([codigo, [nombre]]) => (
                    <option key={codigo} value={codigo}>{codigo} {nombre}</option>
                ))}
            </select>
        </label>
    )
}

function Fecha({ etiqueta, valor, min, onChange }) {
    return (
        <label className={styles.campo}>
            <span>{etiqueta}</span>
            <input type="date" value={valor} min={min} onChange={(e) => onChange(e.target.value)} />
        </label>
    )
}

function BuscadorVuelos() {
    const [tipo, setTipo] = useState('idaVuelta')
    const [tramos, setTramos] = useState([
        { desde: 'ROS', hasta: 'BUE', fecha: '' },
        { desde: 'BUE', hasta: 'ROS', fecha: '' },
    ])
    const [vuelta, setVuelta] = useState('')
    const [pasajeros, setPasajeros] = useState(1)
    const [clase, setClase] = useState('economica')

    const cambiar = (i, datos) => setTramos(tramos.map((t, n) => (n === i ? { ...t, ...datos } : t)))
    const visibles = tipo === 'multi' ? tramos : tramos.slice(0, 1)
    const repetida = visibles.some((t) => t.desde === t.hasta)
    const faltaFecha = visibles.some((t) => !t.fecha) || (tipo === 'idaVuelta' && !vuelta)

    const segmentos = visibles.map((t) => ({ ...t }))
    if (tipo === 'idaVuelta') {
        segmentos.push({ desde: tramos[0].hasta, hasta: tramos[0].desde, fecha: vuelta })
    }

    const destino = tramos[0].hasta
    const s = segmentos
        .map((t) => `${t.desde}-${t.hasta}.${t.fecha.split('-').reverse().join('-')}`)
        .join('.')
    const cabina = clase === 'ejecutiva' ? 'Business' : 'Economy'
    const adultos = `adults=${pasajeros}&numAdults=${pasajeros}`
    const turismocity = `https://www.turismocity.com.ar/vuelos/resultados-a-${ciudades[destino][1]}-${destino}?${adultos}&cabinClass=${cabina}&currency=ARS&s=${s}`

    const tramosUrl = segmentos
        .map((t) => `leg=${t.desde}-${t.hasta}-${t.fecha.replaceAll('-', '')}`)
        .join('&')
    const tipoVuelo = tipo === 'ida' ? 'ONE_WAY' : 'ROUND_TRIP'
    const aerolineas = tipo === 'multi'
        ? 'https://www.aerolineas.com.ar/'
        : `https://www.aerolineas.com.ar/flex-dates-calendar?adt=${pasajeros}&inf=0&chd=0&flexDates=true&cabinClass=${cabina}&flightType=${tipoVuelo}&${tramosUrl}`

    const sitios = [
        ['Turismocity', turismocity],
        ['Aerolíneas Argentinas', aerolineas],
        ['JetSMART', 'https://jetsmart.com/ar/es/'],
    ]
    return (
        <section>
            <h2>Avión</h2>
            <div className={styles.panel}>
                <div className={styles.pestanas}>
                    {Object.entries(tipos).map(([valor, texto]) => (
                        <button key={valor} type="button" aria-pressed={tipo === valor} onClick={() => setTipo(valor)}>
                            {texto}
                        </button>
                    ))}
                </div>

                {visibles.map((t, i) => (
                    <div key={i} className={styles.tramo}>
                        {tipo === 'multi' && <p>Tramo {i + 1}</p>}
                        <Ciudad etiqueta="Desde" valor={t.desde} onChange={(v) => cambiar(i, { desde: v })} />
                        <button type="button" className={styles.secundario}
                            onClick={() => cambiar(i, { desde: t.hasta, hasta: t.desde })}>
                            ⇅ Invertir
                        </button>
                        <Ciudad etiqueta="Hasta" valor={t.hasta} onChange={(v) => cambiar(i, { hasta: v })} />
                        <Fecha etiqueta="Fecha de ida" valor={t.fecha} onChange={(v) => cambiar(i, { fecha: v })} />
                    </div>
                ))}

                {tipo === 'idaVuelta' && (
                    <Fecha etiqueta="Fecha de vuelta" valor={vuelta} min={tramos[0].fecha} onChange={setVuelta} />
                )}
                {tipo === 'multi' && tramos.length < 6 && (
                    <button type="button" className={styles.secundario}
                        onClick={() => setTramos([...tramos, { desde: tramos.at(-1).hasta, hasta: 'ROS', fecha: '' }])}>
                        + Agregar tramo
                    </button>
                )}

                <label className={styles.campo}>
                    <span>Pasajeros</span>
                    <select value={pasajeros} onChange={(e) => setPasajeros(Number(e.target.value))}>
                        {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                </label>
                <label className={styles.campo}>
                    <span>Clase</span>
                    <select value={clase} onChange={(e) => setClase(e.target.value)}>
                        <option value="economica">Económica</option>
                        <option value="ejecutiva">Ejecutiva</option>
                    </select>
                </label>

                {repetida || faltaFecha ? (
                    <p role="alert">
                        {repetida ? 'Elegí ciudades distintas en cada tramo.' : 'Completá las fechas para buscar.'}
                    </p>
                ) : (
                    sitios.map(([nombre, url]) => (
                        <a key={nombre} className={styles.buscar} href={url} target="_blank" rel="noreferrer">
                            Buscar en {nombre}
                        </a>
                    ))
                )}
            </div>
        </section>
    )
}

export default BuscadorVuelos