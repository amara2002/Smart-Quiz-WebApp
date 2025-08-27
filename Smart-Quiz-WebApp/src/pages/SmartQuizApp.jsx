import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SmartQuizApp() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes timer
  const navigate = useNavigate();

  const username = localStorage.getItem("studentRollNumber"); // must match rollNumber

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/questions");
        setQuestions(res.data);
      } catch (err) {
        alert("Failed to load questions");
      }
    };
    fetchQuestions();
  }, []);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      submitScore();
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleNext = () => {
    if (selected === questions[currentIndex].answer) setScore(prev => prev + 1);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelected("");
    } else {
      submitScore();
    }
  };

const submitScore = async () => {
  try {
    const rollNumber = localStorage.getItem("studentRollNumber"); // must match rollNumber
    await axios.post(`http://localhost:5000/api/students/${rollNumber}/score`, { score });
    alert(`Quiz complete! Your score: ${score}`);
    navigate("/"); // Redirect after quiz
  } catch (err) {
    console.error(err);
    alert("Failed to submit score");
  }
};


  if (!questions.length) return <div className="text-center mt-20">Loading questions...</div>;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          Question {currentIndex + 1} of {questions.length}
        </h2>
        <span className="text-red-600 font-semibold">
          Time: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </span>
      </div>

      <p className="mb-4 text-gray-700">{questions[currentIndex].question}</p>

      <div className="flex flex-col gap-2 mb-4">
        {questions[currentIndex].options.map((opt, idx) => (
          <button
            key={idx}
            className={`p-3 rounded border ${
              selected === opt ? "bg-blue-500 text-white" : "bg-gray-100 hover:bg-gray-200"
            }`}
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <button
        className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded transition-colors"
        onClick={handleNext}
        disabled={!selected}
      >
        {currentIndex + 1 === questions.length ? "Finish Quiz" : "Next Question"}
      </button>
    </div>
  );
}
