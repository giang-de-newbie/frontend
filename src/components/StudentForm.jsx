import React, { useState } from "react";
import api from "../api";

const StudentForm = ({ onCreated }) => {
  const [student, setStudent] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
    grade: "",
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/students", student);
      alert("Tạo sinh viên thành công!");
      onCreated();
      setStudent({
        firstName: "",
        lastName: "",
        email: "",
        dob: "",
        grade: "",
      });
    } catch (error) {
      console.error("Lỗi khi tạo sinh viên:", error);
      alert("Lỗi khi tạo sinh viên!");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <input
        name="firstName"
        value={student.firstName}
        onChange={handleChange}
        placeholder="Họ"
        required
        style={inputStyle}
      />
      <input
        name="lastName"
        value={student.lastName}
        onChange={handleChange}
        placeholder="Tên"
        required
        style={inputStyle}
      />
      <input
        name="email"
        value={student.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        required
        style={inputStyle}
      />
      <input
        name="dob"
        value={student.dob}
        onChange={handleChange}
        placeholder="Ngày sinh"
        type="date"
        required
        style={inputStyle}
      />
      <input
        name="grade"
        value={student.grade}
        onChange={handleChange}
        placeholder="Lớp"
        required
        style={inputStyle}
      />
      <button
        type="submit"
        style={{
          backgroundColor: "#0275d8",
          color: "white",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Lưu
      </button>
    </form>
  );
};

const formStyle = {
  marginBottom: "15px",
  display: "flex",
  flexWrap: "wrap",
  gap: "10px",
};

const inputStyle = {
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  flex: "1 1 150px",
};

export default StudentForm;
