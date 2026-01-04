import React from "react";
import { APIComponent } from "./components/APIComponent";

function App() {
  const [separateKey] = React.useState(Symbol());
  const [sharedKey] = React.useState(Symbol());

  return (
    <div id="app">
      <h3>Separate</h3>
      <APIComponent apiKey={separateKey} />
      <br />
      <h3>Shared</h3>
      <APIComponent apiKey={sharedKey} />
      <APIComponent apiKey={sharedKey} />
    </div>
  );
}

export default App;
