import { useNavigate } from "react-router-dom";

export default function StartQuiz() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/quiz");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome to the Quiz</h2>
        <p className="mb-6 text-gray-600">You will have a limited time to complete the quiz. Good luck!</p>
        <button
          onClick={handleStart}
          className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded font-semibold transition-colors"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
