import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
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
                                  <Clima />
          <span className="icono">🪷</span>
          <h1 className="titulo">Mi catálogo de plantas acuáticas</h1>
          <p className="subtitulo">Garden Oaxaca · cultivadas con amor 🌿</p>
        </header>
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

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
