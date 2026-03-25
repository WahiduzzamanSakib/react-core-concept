import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Counter from './counter';
import Player from './player';
import './App.css'

function App() {

  // normal function
  function handleClick() {
    alert("I am hear")
  }

  // arrow function
  const handleClick2 = () => {
    alert("Clicked 2")
  }

  //perametar 
  const handleClick4 = (num) => {
    const newNum = num + 10;
    alert(newNum)
  }

  return (
    <>

      <h1>Get started</h1>

      <Player></Player>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <br />
      <button onClick={handleClick2}>Click Me2</button>
      <br />
      <button onClick={() => alert("Clicked3")}>
        Click Me 3
      </button>
      <br />
      <button onClick={() => handleClick4(10)}>
        Click Me 4
      </button>
    </>
  )
}

export default App
