function Tarjeta({ nombre, descripcion, emoji, onBorrar }) {
  return (
    <div className="tarjeta">
      <h3>{emoji} {nombre}</h3>
      <p>{descripcion}</p>
      <button onClick={onBorrar}>🗑️ Borrar</button>
    </div>
  )
}

export default Tarjeta