import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <button
          onClick={() => navigate("/admin/create-student")}
          className="w-full bg-blue-600 text-white py-3 rounded mb-4 hover:bg-blue-700 transition"
        >
          Create Student
        </button>
        <button
          onClick={() => navigate("/admin/students-list")}
          className="w-full bg-green-600 text-white py-3 rounded mb-4 hover:bg-green-700 transition"
        >
          Students List
        </button>
        <button
          onClick={() => navigate("/admin/quiz-control")}
          className="w-full bg-red-600 text-white py-3 rounded hover:bg-red-700 transition"
        >
          Quiz Control
        </button>
      </div>
    </div>
  );
}
