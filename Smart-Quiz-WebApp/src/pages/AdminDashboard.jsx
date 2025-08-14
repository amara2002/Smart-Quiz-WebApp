import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/scores");
        setStudents(res.data);
      } catch {
        alert("Failed to load student scores");
      }
    };
    fetchScores();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>
      <div className="overflow-x-auto bg-white rounded shadow p-4">
        <table className="min-w-full table-auto border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="border px-4 py-2">Roll Number</th>
              <th className="border px-4 py-2">Full Name</th>
              <th className="border px-4 py-2">Score</th>
              <th className="border px-4 py-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((stu) => (
              <tr key={stu._id} className="text-center">
                <td className="border px-4 py-2">{stu.rollNumber}</td>
                <td className="border px-4 py-2">{stu.fullName}</td>
                <td className="border px-4 py-2">{stu.score}</td>
                <td className="border px-4 py-2">{stu.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
