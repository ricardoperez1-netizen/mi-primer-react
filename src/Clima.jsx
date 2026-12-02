import { useState, useEffect } from 'react'

const URL = 'https://api.open-meteo.com/v1/forecast?latitude=17.06&longitude=-96.72&current=temperature_2m,relative_humidity_2m,precipitation&timezone=America/Mexico_City'

function Clima() {
  const [clima, setClima] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(URL)
      .then((respuesta) => respuesta.json())
      .then((datos) => setClima(datos.current))
      .catch(() => setError('No se pudo obtener el clima 😢'))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <p className="clima">⏳ Cargando el clima de Oaxaca...</p>
  if (error) return <p className="clima">{error}</p>

  const hayQueRegar = clima.relative_humidity_2m < 60 && clima.precipitation === 0

  return (
    <div className="clima">
      <h3>🌤️ Clima en Oaxaca ahora</h3>
      <p>🌡️ {clima.temperature_2m} °C · 💧 Humedad {clima.relative_humidity_2m}% · 🌧️ Lluvia {clima.precipitation} mm</p>
      <p className="consejo">{hayQueRegar ? '🚿 Hoy toca revisar el agua de tus plantas' : '✅ Tus plantas están bien hidratadas'}</p>
    </div>
  )
}

export default Clima