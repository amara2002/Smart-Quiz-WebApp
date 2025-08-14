import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = ({ token }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/students", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStudents(res.data);
      } catch (err) {
        alert("Access denied or token expired");
      }
    };
    fetchStudents();
  }, [token]);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Username</th>
            <th className="p-2">Roll Number</th>
            <th className="p-2">Score</th>
            <th className="p-2">Date Submitted</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id} className="border-b">
              <td className="p-2">{s.username}</td>
              <td className="p-2">{s.rollNumber}</td>
              <td className="p-2">{s.score}</td>
              <td className="p-2">{s.dateSubmitted ? new Date(s.dateSubmitted).toLocaleString() : "Not submitted"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
