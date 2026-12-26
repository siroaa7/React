import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    document.title = name ? `${greeting}, ${name}` : "welcome!"
  }, [name, greeting]);

  return (
    <>
      <h2>Enter your name:</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h2>Choose a greeting:</h2>
      <input
        type="text"
        value={greeting}
        onChange={(e) => setGreeting(e.target.value)}
      />
    </>
  );
}

export default App;
