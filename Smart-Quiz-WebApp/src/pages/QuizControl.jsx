import { useState, useEffect } from "react";
import axios from "axios";

export default function QuizControl() {
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    const fetchStatus = async () => {
      const res = await axios.get("http://localhost:5000/api/admin/quiz-status");
      setQuizOpen(res.data.open);
    };
    fetchStatus();
  }, []);

  const toggleQuiz = async () => {
    const res = await axios.post("http://localhost:5000/api/admin/toggle-quiz", { open: !quizOpen });
    setQuizOpen(res.data.open);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-6">Quiz Control</h2>
        <button
          onClick={toggleQuiz}
          className={`w-full py-3 rounded text-white ${quizOpen ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}`}
        >
          {quizOpen ? "Close Quiz" : "Open Quiz"}
        </button>
      </div>
    </div>
  );
}
