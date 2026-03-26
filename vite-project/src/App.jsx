import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoanForm from './LoanForm'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero" style={{margin:"50px", padding:"70px"}}>
          <LoanForm/>
        </div>
        </section>
    </>
  )
}

export default App
