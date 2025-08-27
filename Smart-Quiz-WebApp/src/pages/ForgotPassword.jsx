import { useState } from "react";
import axios from "axios";

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const username = localStorage.getItem("studentRollNumber");

  const handleChange = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/student/change-password", { username, oldPassword, newPassword });
      alert("Password changed successfully");
      setOldPassword(""); setNewPassword("");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to change password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white p-6 rounded shadow flex flex-col gap-2" onSubmit={handleChange}>
        <h2 className="text-xl font-bold mb-2">Change Password</h2>
        <input type="password" placeholder="Old Password" value={oldPassword} onChange={e => setOldPassword(e.target.value)} className="p-2 border rounded" required />
        <input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="p-2 border rounded" required />
        <button className="bg-blue-600 text-white py-2 rounded mt-2">Change Password</button>
      </form>
    </div>
  );
}
