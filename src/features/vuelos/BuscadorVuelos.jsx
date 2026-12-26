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

function revisarFecha(fecha, hoy, max, anterior, mensajeOrden) {
    if (!fecha) return ''
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return 'El año tiene que tener 4 números.'
    if (fecha < hoy) return 'La fecha no puede ser anterior a hoy.'
    if (fecha > max) return 'Solo se puede buscar hasta un año en adelante.'
    if (anterior && fecha < anterior) return mensajeOrden
    return ''
}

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

function Fecha({ etiqueta, valor, min, max, error, onChange }) {
    const [invalida, setInvalida] = useState(false)
    const [editando, setEditando] = useState(false)

    const anioIncompleto = editando && valor < '1000'
    let mensaje = anioIncompleto ? '' : error
    if (invalida) mensaje = 'La fecha está incompleta o no existe.'

    const abrirAlmanaque = (e) => {
        try {
            e.currentTarget.showPicker?.()
        } catch {
            // si el navegador no lo permite, se puede escribir igual
        }
    }

    return (
        <div>
            <label className={styles.campo}>
                <span>{etiqueta}</span>
                <input type="date" value={valor} min={min} max={max}
                    onClick={abrirAlmanaque}
                    onFocus={() => setEditando(true)}
                    onChange={(e) => {
                        if (e.target.value) setInvalida(false)
                        onChange(e.target.value)
                    }}
                    onBlur={(e) => {
                        setEditando(false)
                        setInvalida(e.target.validity.badInput)
                    }} />
            </label>
            {mensaje && (
                <p role="alert" style={{ color: '#f6b40e', margin: '0.35rem 1rem 0' }}>
                    {mensaje}
                </p>
            )}
        </div>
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
    const agregar = () => {
        const desde = tramos.at(-1).hasta
        setTramos([...tramos, { desde, hasta: desde === 'ROS' ? 'BUE' : 'ROS', fecha: '' }])
    }
    const quitar = (i) => setTramos(tramos.filter((_, n) => n !== i))

    const visibles = tipo === 'multi' ? tramos : tramos.slice(0, 1)
    const segmentos = visibles.map((t) => ({ ...t }))
    if (tipo === 'idaVuelta') {
        segmentos.push({ desde: tramos[0].hasta, hasta: tramos[0].desde, fecha: vuelta })
    }

    const ahora = new Date()
    const hoy = ahora.toLocaleDateString('en-CA') // AAAA-MM-DD en hora local
    ahora.setFullYear(ahora.getFullYear() + 1)
    const max = ahora.toLocaleDateString('en-CA')

    const mensajeOrden = tipo === 'idaVuelta'
        ? 'La vuelta no puede ser anterior a la ida.'
        : 'No puede ser anterior al tramo previo.'
    const errores = segmentos.map((t, i) =>
        revisarFecha(t.fecha, hoy, max, segmentos[i - 1]?.fecha, mensajeOrden))

    let aviso = ''
    if (visibles.some((t) => t.desde === t.hasta)) {
        aviso = 'Elegí ciudades distintas en cada tramo.'
    } else if (segmentos.some((t) => !t.fecha)) {
        aviso = 'Completá las fechas para buscar.'
    } else if (errores.some(Boolean)) {
        aviso = 'Revisá las fechas marcadas.'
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

    const tramosKayak = tipo === 'multi'
        ? segmentos.map((t) => `${t.desde}-${t.hasta}/${t.fecha}`).join('/')
        : `${tramos[0].desde}-${destino}/${segmentos.map((t) => t.fecha).join('/')}`
    const claseKayak = clase === 'ejecutiva' ? '/business' : ''
    const kayak = `https://www.kayak.com.ar/flights/${tramosKayak}${claseKayak}/${pasajeros}adults`

        const sitios = [
        ['Buscar en Turismocity', turismocity],
        [tipo === 'multi' ? 'Abrir Aerolíneas Argentinas' : 'Buscar en Aerolíneas Argentinas', aerolineas],
        ['Buscar en KAYAK', kayak],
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
                        <Fecha etiqueta="Fecha de ida" valor={t.fecha} min={visibles[i - 1]?.fecha || hoy}
                            max={max} error={errores[i]} onChange={(v) => cambiar(i, { fecha: v })} />
                        {tipo === 'multi' && tramos.length > 2 && (
                            <button type="button" className={styles.secundario} onClick={() => quitar(i)}>
                                Quitar tramo
                            </button>
                        )}
                    </div>
                ))}

                {tipo === 'idaVuelta' && (
                    <Fecha etiqueta="Fecha de vuelta" valor={vuelta} min={tramos[0].fecha || hoy}
                        max={max} error={errores[1]} onChange={setVuelta} />
                )}
                {tipo === 'multi' && tramos.length < 6 && (
                    <button type="button" className={styles.secundario} onClick={agregar}>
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

                {aviso ? (
                    <p role="alert">{aviso}</p>
                ) : (
                    sitios.map(([texto, url]) => (
                        <a key={texto} className={styles.buscar} href={url} target="_blank" rel="noreferrer">
                            {texto}
                        </a>
                    ))
                )}
            </div>
        </section>
    )
}

export default BuscadorVuelos