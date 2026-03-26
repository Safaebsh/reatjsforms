import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoanForm from './LoanForm'
import MyComponent from './MyComponent'
function App() {
  const [count, setCount] = useState(0)
const title ="Loan Project"
  return (
    <>
      <section id="center">
        <div className="hero" style={{margin:"50px", padding:"70px"}}>
          <LoanForm />
        </div>
        </section>
    </>
  )
}

export default App
