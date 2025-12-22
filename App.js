import React from "react"
import ReactDOM from "react-dom/client"

const parent1 = React.createElement("h1", {id: "heading"}, "Namaste React")

/* This is a react element same as above 
    (babel converts below jsx to createElement object)
*/
const parent2 = <h1 id="heading">Namaste React from JSX</h1>;

console.log(parent1);
console.log(parent2);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent1);

