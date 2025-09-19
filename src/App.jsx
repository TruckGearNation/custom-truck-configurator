import { useState } from 'react'
import { Canvas } from "@react-three/fiber"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { OrbitControls } from '@react-three/drei'
//import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Canvas camera={{
        position: [3, 3, 3],
      }}>
        <color attach="background" args={["#333333"]} />
        <OrbitControls />
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshNormalMaterial />
        </mesh>


      </Canvas>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
