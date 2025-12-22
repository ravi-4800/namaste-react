import React from "react"
import ReactDOM from "react-dom/client"

const elem = <div>React Element</div>

/* component composition */
const HeadingComponent = () => {
    return (
        <div>
            <h1 id="heading">Namaste React Functional Component</h1>
        </div>
    )
}

const title = (
    <h1 className="head">
        <HeadingComponent />
        Namaste React using JSX
    </h1>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(title)

