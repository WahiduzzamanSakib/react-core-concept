import { useState } from "react"

export default function Counter() {

    const [count, setCount] = useState(0)

    const handleClick = () => {
        const newCount = count + 1;
        setCount(newCount)
    }

    const style = {
        border: "2px solid green",
        margin: "20px auto",
        padding: "10px",
        width: "50%",
        borderRadius: "10px"
    }

    return (
        <div style={style}>
            <h3>Count: {count}</h3>

            <button onClick={handleClick}
                style={{
                    padding: "5px", width: "50px",
                    animation: "swing 1.6s infinite"
                }}>Add</button>
        </div>
    )
}