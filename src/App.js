import React, { useState } from "react";
import "./App.css";

function App() {
  // 🔹 Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");

  // 🔹 Registered candidates list
  const [candidates, setCandidates] = useState([]);

  // 🔹 Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !age || !gender || !location) {
      alert("Please fill all fields");
      return;
    }

    const newCandidate = {
      name,
      email,
      password,
      age,
      gender,
      location,
    };

    setCandidates([...candidates, newCandidate]);

    // Clear form
    setName("");
    setEmail("");
    setPassword("");
    setAge("");
    setGender("");
    setLocation("");
  };

  return (
    <div className="container">
      <h2 className="title">Registration Form</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          placeholder="Enter Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button type="submit">Register</button>
      </form>

      {/* 🔹 Registered Candidates Table */}
      {candidates.length > 0 && (
        <>
          <h3 className="table-title">Registered Candidates</h3>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Location</th>
              </tr>
            </thead>

            <tbody>
              {candidates.map((candidate, index) => (
                <tr key={index}>
                  <td>{candidate.name}</td>
                  <td>{candidate.email}</td>
                  <td>{candidate.age}</td>
                  <td>{candidate.gender}</td>
                  <td>{candidate.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default App;
