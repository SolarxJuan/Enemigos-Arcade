import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CrearEnemigo() {
  const [nombre, setNombre] = useState('')
  const [tipo, setTipo] = useState('')
  const [vida, setVida] = useState('')
  const [ataque, setAtaque] = useState('')
  const navigate = useNavigate()

  async function guardar(e) {
    e.preventDefault()
    await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
  },
  body: JSON.stringify({ nombre, tipo, vida, ataque })
})
    navigate('/')
  }

  return (
    <div>
      <h2>Crear Enemigo</h2>
      <form onSubmit={guardar}>
        <input placeholder="Nombre" onChange={e => setNombre(e.target.value)} />
        <input placeholder="Tipo" onChange={e => setTipo(e.target.value)} />
        <input placeholder="Vida" onChange={e => setVida(e.target.value)} />
        <input placeholder="Ataque" onChange={e => setAtaque(e.target.value)} />
        <button type="submit">Guardar</button>
      </form>
    </div>
  )
}

export default CrearEnemigo