// // src/main.jsx
// import React from 'react';
// import ReactDOM from 'react-dom/client';  // Use this for React 18+
// import App from './App';
// import './index.css';  // If you have global styles, import here

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// src/main.jsx  (or index.js)// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'  // keep if you have it

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)