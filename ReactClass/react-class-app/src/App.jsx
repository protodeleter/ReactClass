import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './Components/ui/Header/Header.tsx'
import './Components/ui/Footer/Footer.tsx'
import Header from "./Components/ui/Header/Header.tsx";
import Footer from "./Components/ui/Footer/Footer.tsx";
import Main from './Components/ui/Main/Main.tsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>

      <Main/>

      <Footer/>
    </>
  )
}

export default App
