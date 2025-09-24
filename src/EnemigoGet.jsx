import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function EnemigoGet() {
  const [enemigos, setEnemigos] = useState([])
  const navigate = useNavigate()

  const headers = {
    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
  }

  useEffect(() => {
    fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?select=*', {
      headers
    })
      .then(res => res.json())
      .then(data => setEnemigos(data))
  }, [])

  async function eliminar(id) {
    await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/enemigo?id_enemigo=eq.${id}`, {
      method: 'DELETE',
      headers
    })
    setEnemigos(enemigos.filter(e => e.id_enemigo !== id))
  }

  return (
    <div>
      <h2>Lista de Enemigos</h2>
      <button onClick={() => navigate('/enemigo/crear')}>Crear nuevo enemigo</button>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Nombre</th><th>Tipo</th><th>Vida</th><th>Ataque</th><th>Opciones</th>
          </tr>
        </thead>
        <tbody>
          {enemigos.map(e => (
            <tr key={e.id_enemigo}>
              <td>{e.id_enemigo}</td>
              <td>{e.nombre}</td>
              <td>{e.tipo}</td>
              <td>{e.vida}</td>
              <td>{e.ataque}</td>
              <td>
                <button onClick={() => navigate(`/enemigo/actualizar/${e.id_enemigo}`)}>Actualizar</button>
                <button onClick={() => eliminar(e.id_enemigo)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EnemigoGet