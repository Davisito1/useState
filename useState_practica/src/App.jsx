import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Boton from './components/boton'
import Input from './components/input'

function App() {
  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [carnet, setCarnet] = useState("")
  const [estudiantes, setEstudiantes] = useState([])

  function agregarEstudiante() {
    if (!nombre || !apellido || !carnet){
      return
      console.log("no xd")
    }

    setEstudiantes([...estudiantes, {nombre: nombre, apellido: apellido, carnet: carnet}])
    setEstudiantes("")
    setNombre("")
    setApellido("")
    setCarnet("")
    console.log("el diablo xd")
  }

  return (
    <>
      <div className='divForm'>
        <h1>Registro de Estudiantes</h1>
        <Input placeholder='Nombre del estudiante' value={nombre} onChange={(e) => setNombre(e.target.value)} type="text"/>
        <Input placeholder="Apellido del estudiante" value={apellido} onChange={(e) => setApellido(e.target.value)} type="text"/>
        <Input placeholder="Carnet del estudiante" value={carnet} onChange={(e) => setCarnet((e.target.value))} type="text"></Input>
        <Boton label="Agregar" onClick={agregarEstudiante}></Boton>
      </div>

      <h2>Listado:</h2>
      <u>
        {estudiantes.map((estudiante, index) => (
          <li key={index}>Nombre: {estudiante.nombre} | Apellido: {estudiante.apellido} | Carnet: {estudiante.carnet}</li>
        ))}
      </u>
    </>
  )
}

export default App
