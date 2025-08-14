import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [fullName, setFullName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/student/forgot-password", {
        fullName,
        rollNumber,
        email,
      });
      alert("Request sent. Admin will reset your password.");
    } catch (err) {
      alert(err.response?.data?.error || "Request failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Forgot Password</h1>
      <form
        className="flex flex-col gap-4 bg-white p-6 rounded shadow"
        onSubmit={handleReset}
      >
        <input
          placeholder="Full Name"
          className="p-2 border rounded"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
        <input
          placeholder="Roll Number"
          className="p-2 border rounded"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        >
          Request Reset
        </button>
      </form>
    </div>
  );
}
