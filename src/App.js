import React from "react";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1>Quản lý Sinh viên</h1>
      <StudentList />
    </div>
  );
}

export default App;
