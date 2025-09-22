import React from "react";
import "./App.css";

function App() {
  const handleClick = () => {
    window.alert("Hello World!");
  };

  return (
    <div className="app">
      <h1 className="title">My hello button</h1>
      <button onClick={handleClick} className="hello-button">
        Hello
      </button>
    </div>
  );
}

export default App;