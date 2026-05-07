import React, { useState, useEffect } from "react";

// Props Example
function Student(props) {
  return <h2>Student Name: {props.name}</h2>;
}

function App() {

  // State + useState Example
  const [count, setCount] = useState(0);

  // useEffect Example
  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Assessment</h1>

      {/* Props Example */}
      <h2>1. Props Example</h2>
      <Student name="Yogesh" />

      {/* State and useState Example */}
      <h2>2. State and useState Example</h2>
      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      {/* useEffect Example */}
      <h2>3. useEffect Example</h2>
      <p>Check console for message.</p>
    </div>
  );
}

export default App;