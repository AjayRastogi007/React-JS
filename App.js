import React from 'react';
import ReactDOM from 'react-dom/client';

// JSX -> is not HTML in JavaScript. It just has XML or HTML like syntax. This is a React element
const jsxHeading = <h1 className="heading">Hello World from JSX</h1>
const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxHeading);

// React Components
// 1. Class Based Components (old)
// 2. Functional Components (new) => A javascript fuction that returns JSX
const HeadingComponent = () => {
    return (
        <h1 className="heading">Functional Component in React</h1>
    );
}
root.render(<HeadingComponent/>);
