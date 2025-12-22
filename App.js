import React from "react"
import ReactDOM from "react-dom/client"

const elem = <div>React Element</div>

const title = (
    <h1 className="head">
        {elem}
        Namaste React using JSX
    </h1>
);

/* component composition */
const HeadingComponent = () => {
    return (
        <div>
            {title}
            <h1 id="heading">Namaste React Functional Component</h1>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<HeadingComponent />)

