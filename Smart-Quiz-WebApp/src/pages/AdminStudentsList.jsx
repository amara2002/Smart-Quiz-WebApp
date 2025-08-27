import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminStudentsList() {
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ fullName: "", rollNumber: "", email: "" });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/students");
      setStudents(res.data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const handleEdit = (student) => {
    setEditId(student._id);
    setFormData({ fullName: student.fullName, rollNumber: student.rollNumber, email: student.email });
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/students/${id}`, formData);
      setEditId(null);
      fetchStudents();
    } catch (err) {
      console.error("Failed to save student:", err);
      alert("Failed to save changes");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/students/${id}`);
      setStudents(students.filter((stu) => stu._id !== id));
    } catch (err) {
      alert("Failed to delete student");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Students List</h2>
      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Full Name</th>
            <th className="p-2">Roll Number</th>
            <th className="p-2">Email</th>
            <th className="p-2">Score</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu._id} className="border-t">
              <td className="p-2">
                {editId === stu._id ? (
                  <input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="border p-1 w-full"
                  />
                ) : (
                  stu.fullName
                )}
              </td>
              <td className="p-2">
                {editId === stu._id ? (
                  <input
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                    className="border p-1 w-full"
                  />
                ) : (
                  stu.rollNumber
                )}
              </td>
              <td className="p-2">
                {editId === stu._id ? (
                  <input
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border p-1 w-full"
                  />
                ) : (
                  stu.email
                )}
              </td>
              <td className="p-2">{stu.score || 0}</td>
              <td className="p-2 flex gap-2">
                {editId === stu._id ? (
                  <button
                    onClick={() => handleSave(stu._id)}
                    className="bg-green-500 text-white px-2 rounded"
                  >
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(stu)}
                      className="bg-blue-500 text-white px-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(stu._id)}
                      className="bg-red-500 text-white px-2 rounded"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
