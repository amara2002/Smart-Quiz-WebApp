import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function StartQuiz() {
  const [quizOpen, setQuizOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkQuiz = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admin/quiz-status");
        setQuizOpen(res.data.open);
      } catch {
        setQuizOpen(false);
      }
    };
    checkQuiz();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-md rounded p-8 w-full max-w-md text-center">
        {quizOpen ? (
          <>
            <h2 className="text-2xl font-bold mb-6">Quiz is Open!</h2>
            <button
              onClick={() => navigate("/quiz")}
              className="w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Start Quiz
            </button>
          </>
        ) : (
          <h2 className="text-2xl font-bold text-red-600">Quiz is not open yet</h2>
        )}
      </div>
    </div>
  );
}
