import { useState } from "react";
import "./style.css";

function App() {
  const [name, setName] = useState("");      // Stores the input value
  const [submittedName, setSubmittedName] = useState(""); // Stores submitted name

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    setSubmittedName(name);
    setName(""); // Clear input after submission
  };

  return (
    <div className="container">
      <h1>Name Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
      {submittedName && (
        <p className="output">Your name is: {submittedName}</p>
      )}
    </div>
  );
}

export default App;
