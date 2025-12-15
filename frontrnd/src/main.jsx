// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );
// function App() {
//   const [dark, setDark] = React.useState(false);

//   return (
//     <div className={dark ? "dark" : ""}>
//       <button onClick={() => setDark(!dark)}>Toggle Dark Mode</button>
//       <h1>Hello World</h1>
//       <p>This text uses the global theme variables!</p>
//     </div>
//   );
// }

// import React from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css"; // <-- Import CSS

// function App() {
//   const [dark, setDark] = React.useState(false);

//   return (
//     <div className={dark ? "dark" : ""}>
//       <button onClick={() => setDark(!dark)}>Toggle Dark Mode</button>
//       <h1>Hello World</h1>
//       <p>This text uses the global theme variables!</p>
//     </div>
//   );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );


import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./utils/routes";
import "./index.css";

function App() {
  const [dark, setDark] = useState(false);
  
  return (
    <div className={dark ? "dark" : ""}>
      <button
        className="p-2 m-4 bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded"
        onClick={() => setDark(!dark)}
      >
        Toggle Dark Mode
      </button>

      {/* React Router */}
      <RouterProvider router={router} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
