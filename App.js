import React from "react"
import ReactDOM from "react-dom/client"

/* If there is only one statement inside a function,
    there's no need for curly braces and return keyword in a react component.
*/
const Parent1 = () => <h1 id="heading">Namaste React from JSX</h1>;
const Parent2 = () => {
    return <h1 id="heading">Namaste React from JSX</h1>;
}

/* if there are multiple statement or tag inside tag, we use () to combine them */
const Parent3 = () => {
    return (
        <div>
            <h1>Namaste React</h1>
            <h2>from Ravi!</h2>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<Parent1 />);
root.render(<Parent2 />);
root.render(<Parent3 />)

