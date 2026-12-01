function Tarjeta({ nombre, descripcion, emoji }) {
  return (
    <div className="tarjeta">
      <h3>{emoji} {nombre}</h3>
      <p>{descripcion}</p>
    </div>
  )
}

export default Tarjeta