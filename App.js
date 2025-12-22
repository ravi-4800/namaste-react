import React from "react"
import ReactDOM from "react-dom/client"

const Heading = () => <h1 id="heading">Namaste React from JSX</h1>;


/* component composition */
const Parent = () => {
    return (
        <div>
            <Heading />
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Parent />)

