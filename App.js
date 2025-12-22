import React from "react"
import ReactDOM from "react-dom/client"

const Title = (
    <h1 className="head">
        Namaste React using JSX
    </h1>
);

/* component composition */
const HeadingComponent = () => {
    return (
        <div>
            {Title()}
            <Title />
            <Title></Title>
            <h1 id="heading">Namaste React Functional Component</h1>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Parent />)

