import { useState, useEffect } from 'react'
import './App.css'
import Tarjeta from './Tarjeta'
import Clima from './Clima'

function App() {
  const [count, setCount] = useState(0)
  const [plantas, setPlantas] = useState(() => {
    const guardadas = localStorage.getItem('mis-plantas')
    if (guardadas) return JSON.parse(guardadas)
    return [
      { id: 1, emoji: '🪷', nombre: 'Nenúfar', descripcion: 'Flores que flotan sobre el agua.' },
      { id: 2, emoji: '🌿', nombre: 'Colocasia', descripcion: 'Hojas grandes en forma de corazón.' },
      { id: 3, emoji: '🍃', nombre: 'Lenteja de agua', descripcion: 'Pequeñita y crece muy rápido.' },
    ]
  })
  const [nuevaPlanta, setNuevaPlanta] = useState('')

  useEffect(() => {
    localStorage.setItem('mis-plantas', JSON.stringify(plantas))
  }, [plantas])

  function agregarPlanta() {
    if (nuevaPlanta.trim() === '') return
    const planta = { id: Date.now(), emoji: '🌱', nombre: nuevaPlanta, descripcion: 'Planta nueva en mi colección.' }
    setPlantas([...plantas, planta])
    setNuevaPlanta('')
  }

  function borrarPlanta(id) {
    setPlantas(plantas.filter((p) => p.id !== id))
  }

  return (
    <>
      <section id="center">
        <header className="encabezado">
          <span className="icono">🪷</span>
          <h1 className="titulo">Mi catálogo de plantas acuáticas</h1>
          <p className="subtitulo">Garden Oaxaca · cultivadas con amor 🌿</p>
        </header>

        <Clima />

        <div className="agregar">
          <input
            value={nuevaPlanta}
            onChange={(e) => setNuevaPlanta(e.target.value)}
            placeholder="Nombre de la planta"
            onKeyDown={(e) => e.key === 'Enter' && agregarPlanta()}
          />
          <button onClick={agregarPlanta}>➕ Agregar</button>
        </div>

        <p>Tienes {plantas.length} plantas en tu colección</p>

        <div className="tarjetas">
          {plantas.map((p) => (
            <Tarjeta
              key={p.id}
              emoji={p.emoji}
              nombre={p.nombre}
              descripcion={p.descripcion}
              onBorrar={() => borrarPlanta(p.id)}
            />
          ))}
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Plantas regadas: {count}
        </button>
      </section>
    </>
  )
}

export default App