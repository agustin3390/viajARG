import { useEffect, useState } from 'react'
import styles from './Lugares.module.css'

const iconos = {
  restaurant: '🍽️', fast_food: '🍕', cafe: '☕', bar: '🍺', pub: '🍺', ice_cream: '🍦',
  museum: '🏛️', attraction: '🎡', viewpoint: '🌄',
  hotel: '🏨', hostel: '🛏️', guest_house: '🏠', chalet: '🛖', camp_site: '⛺',
  pharmacy: '💊', hospital: '🏥', clinic: '🩺', police: '👮',
}

const cache = new Map()

function deCommons(archivo) {
  const nombre = encodeURIComponent(archivo)
  return {
    url: `https://commons.wikimedia.org/wiki/Special:FilePath/${nombre}?width=500`,
    fuente: `https://commons.wikimedia.org/wiki/File:${nombre}`,
  }
}

async function buscarFoto({ commons, wikidata, wikipedia }) {
  if (commons?.startsWith('File:')) return deCommons(commons.slice(5))

  if (wikidata) {
    const r = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetclaims&property=P18&entity=${encodeURIComponent(wikidata)}&format=json&origin=*`)
    const d = await r.json()
    const archivo = d.claims?.P18?.[0]?.mainsnak?.datavalue?.value
    if (archivo) return deCommons(archivo)
  }

  const [, idioma, titulo] = wikipedia?.match(/^([a-z-]+):(.+)$/) ?? []
  if (idioma) {
    const r = await fetch(`https://${idioma}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(titulo.replaceAll(' ', '_'))}`)
    const d = await r.json()
    if (d.thumbnail) return { url: d.thumbnail.source, fuente: d.content_urls.desktop.page }
  }
  return null
}

function Foto({ lugar, grande = false, conCredito = false }) {
  const [foto, setFoto] = useState(null)

  useEffect(() => {
    let vigente = true
    if (!cache.has(lugar.id)) cache.set(lugar.id, buscarFoto(lugar).catch(() => null))
    cache.get(lugar.id).then((f) => vigente && setFoto(f))
    return () => {
      vigente = false
    }
  }, [lugar])

  const clase = grande ? styles.fotoGrande : styles.foto

  if (!foto) return <span className={clase} aria-hidden="true">{iconos[lugar.tipo] ?? '📍'}</span>

  return (
    <>
      <img className={clase} src={foto.url} alt={lugar.nombre} loading="lazy" onError={() => setFoto(null)} />
      {conCredito && (
        <a className={styles.detalle} href={foto.fuente} target="_blank" rel="noreferrer">Foto: Wikimedia</a>
      )}
    </>
  )
}

export default Foto