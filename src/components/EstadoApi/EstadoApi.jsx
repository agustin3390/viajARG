import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function EstadoApi() {
    const [mensaje, setMensaje] = useState('')

    useEffect(() => {
        const espera = setTimeout(() => setMensaje('Conectando, puede tardar un minuto...'), 2000)

        fetch(`${API_URL}/api/salud`)
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error()
                setMensaje('')
            })
            .catch(() => setMensaje('No pudimos conectar. Revisá tu conexión y recargá.'))
            .finally(() => clearTimeout(espera))

        return () => clearTimeout(espera)
    }, [])

    if (!mensaje) return null

    return (
        <p role="status" style={{ margin: 0, padding: '0.5rem 1rem', background: '#f6b40e', textAlign: 'center' }}>
            {mensaje}
        </p>
    )
}

export default EstadoApi