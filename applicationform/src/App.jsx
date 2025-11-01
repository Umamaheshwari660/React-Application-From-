import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !course) {
      setMessage("Please fill all fields!");
    } else {
      setMessage(`Thank you ${name}, you applied for ${course} course!`);
    }
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Application Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div><br/>

        <div>
          <label>Email: </label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div><br/>

        <div>
          <label>Course: </label>
          <select value={course} onChange={(e) => setCourse(e.target.value)}>
            <option value="">--Select--</option>
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
          </select>
        </div><br/>

        <button type="submit">Submit</button>
      </form>

      <p style={{ color: "blue" }}>{message}</p>
    </div>
  );
}

export default App;
