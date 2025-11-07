import React, { useEffect, useState } from "react";
import api from "../api";
import StudentForm from "./StudentForm";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Biến phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10; // 10 sinh viên mỗi trang

  // Lấy danh sách sinh viên (hỗ trợ tìm kiếm & phân trang)
  const fetchStudents = async (page = 1, search = "") => {
    try {
      setLoading(true);
      const res = await api.get("/students", {
        params: { page, limit, search },
      });

      // Backend trả về { currentPage, totalPages, results }
      const data = res.data.results || [];
      setStudents(data);
      setCurrentPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error("Lỗi khi tải danh sách sinh viên:", error);
    } finally {
      setLoading(false);
    }
  };

  // Lần đầu load trang → lấy danh sách
  useEffect(() => {
    fetchStudents();
  }, []);

  // Hàm tìm kiếm
  const handleSearch = () => {
    setCurrentPage(1); // reset về trang đầu tiên
    fetchStudents(1, searchTerm);
  };

  // Chuyển trang
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      fetchStudents(newPage, searchTerm);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      {/* Thanh tìm kiếm */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Nhập tên"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "8px 12px",
            backgroundColor: "#0275d8",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Tìm kiếm
        </button>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "8px 12px",
            backgroundColor: showForm ? "#d9534f" : "#5cb85c",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {showForm ? "Đóng form" : "Thêm sinh viên"}
        </button>
      </div>

      {/* Form thêm sinh viên */}
      {showForm && (
        <StudentForm
          onCreated={() => {
            fetchStudents(currentPage);
            setShowForm(false);
          }}
        />
      )}

      {/* Bảng danh sách sinh viên */}
      {loading ? (
        <p>Đang tải dữ liệu..</p>
      ) : (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#fafafa",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th style={thStyle}>Họ</th>
                <th style={thStyle}>Tên</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Ngày sinh</th>
                <th style={thStyle}>Lớp</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    style={{ textAlign: "center", padding: "10px" }}
                  >
                    Không có sinh viên nào.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.id} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={tdStyle}>{s.firstName}</td>
                    <td style={tdStyle}>{s.lastName}</td>
                    <td style={tdStyle}>{s.email}</td>
                    <td style={tdStyle}>
                      {s.dob
                        ? new Date(s.dob).toLocaleDateString("vi-VN")
                        : "—"}
                    </td>
                    <td style={tdStyle}>{s.grade || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* 🔹 Phân trang */}
          <div
            style={{
              marginTop: "15px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              style={pageBtn}
            >
              « Trước
            </button>
            <span>
              Trang {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              style={pageBtn}
            >
              Sau »
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// CSS
const thStyle = {
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "left",
  fontWeight: "bold",
};

const tdStyle = {
  padding: "8px",
  border: "1px solid #ddd",
};

const pageBtn = {
  padding: "6px 12px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  cursor: "pointer",
  backgroundColor: "#f8f9fa",
};

export default StudentList;
