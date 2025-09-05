import React from 'react';
import ReactDOM from 'react-dom/client';

// A Single Element
const heading = React.createElement("h1", { id: "heading" }, "Hello World from React");
// heading --> ReactElement --> object
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);  //here render function convert the javascript object to html

// Nested Structure
const parent =
    React.createElement(
        "div", { id: "parent" },
        React.createElement("div", { id: "child" },
            [
                React.createElement("h1", {}, "This is h1 tag"),
                React.createElement("h2", {}, "This is h2 tag")
            ] 
        )
    );
root.render(parent);

