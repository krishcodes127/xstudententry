import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({ name: "", age: "", grade: "" });
  const [students, setStudents] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAdd = () => {
    const { name, age, grade } = formData;
    if (!name || !age || !grade) return;
    setStudents([...students, formData]);
    setFormData({ name: "", age: "", grade: "" });
  };

  const handleClear = () => {
    setFormData({ name: "", age: "", grade: "" });
  };

  const handleRemove = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Student Entry Form</h1>
        <p className="subtitle">Add students and review the list below.</p>

        <div className="form">
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. MS Dhoni"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="e.g. 14"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Grade</label>
            <select
               name="grade"
               value={formData.grade}
               onChange={handleChange}
               >
           <option value="">Select grade</option>
           <option value="1">Class 1</option>
           <option value="2">Class 2</option>
           <option value="3">Class 3</option>
           <option value="4">Class 4</option>
           <option value="5">Class 5</option>
           <option value="6">Class 6</option>
           <option value="7">Class 7</option>
           <option value="8">Class 8</option>
           <option value="9">Class 9</option>
           <option value="10">Class 10</option>
           </select>
          </div>
        </div>

        <div className="buttons">
          <button className="add-btn" onClick={handleAdd}>
            Add Student
          </button>
          <button className="clear-btn" onClick={handleClear}>
            Clear
          </button>
        </div>

        {students.length === 0 ? (
          <p className="no-data">No students added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Grade</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, index) => (
                <tr key={index}>
                  <td>{s.name}</td>
                  <td>{s.age}</td>
                  <td>{s.grade}</td>
                  <td>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(index)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;