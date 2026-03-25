import { useState } from "react"

export default function Player() {
  const [count, setCount] = useState(0)
  const [fours, setFours] = useState(0)
  const [sixes, setSixes] = useState(0)

  const handleSingle = () => {
    const newRuns = count + 1;
    setCount(newRuns)
  }
  const handleFour = () => {
    const newRuns = count + 4;
    const totalFours = fours + 1;
    setFours(totalFours)
    setCount(newRuns)
  }
  const handleSixs = () => {
    const newRuns = count + 6;
    const totalSixes = sixes + 1;
    setSixes(totalSixes)
    setCount(newRuns)
  }

  return (
    <div>
      <h3>Player: Sakib</h3>
      <p><small>Fours: {fours}</small></p>
      <p><small>Six: {sixes}</small></p>
      {
        count > 100 && <h2>Congrats, Your Score: 100+</h2>
      }
      {
        count > 50 && count <= 100 && <h2>Congrats, Your Score: 50+</h2>
      }
      <h3>Runs: {count}</h3>
      <div style={{ display: "flex", gap: "5px", justifyContent: "center" }}>
        <button onClick={handleSingle}>Single</button>
        <button onClick={handleFour}>Four</button>
        <button onClick={handleSixs}>Six</button>
      </div>
    </div>
  )
}