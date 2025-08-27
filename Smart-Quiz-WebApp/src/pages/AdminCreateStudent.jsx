import { useState } from "react";
import axios from "axios";

export default function AdminCreateStudent() {
  const [fullName, setFullName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/admin/create-student", { fullName, rollNumber, email });
      setSuccess("Student created successfully!");
      setError("");
      setFullName(""); setRollNumber(""); setEmail("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create student");
      setSuccess("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-md rounded p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Create Student</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {success && <p className="text-green-500 mb-4">{success}</p>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="p-3 border rounded"/>
          <input type="text" placeholder="Roll Number" value={rollNumber} onChange={(e) => setRollNumber(e.target.value)} required className="p-3 border rounded"/>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="p-3 border rounded"/>
          <button type="submit" className="bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">Create</button>
        </form>
      </div>
    </div>
  );
}
