import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4 py-10">
      <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-3xl w-full text-center">
        <h1 className="text-5xl sm:text-4xl font-extrabold mb-6 text-gray-800">
          Welcome to Smart Quiz App
        </h1>
        <p className="text-gray-600 text-lg sm:text-base mb-8">
          Challenge yourself with interactive quizzes, track your scores, and see your ranking among peers. Ready to start your learning journey?
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link
            to="/student-login"
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-8 rounded-xl font-semibold shadow-md transition-all duration-300"
          >
            Student Login
          </Link>
          <Link
            to="/admin-login"
            className="bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-xl font-semibold shadow-md transition-all duration-300"
          >
            Admin Login
          </Link>
        </div>
      </div>

      <p className="mt-12 text-gray-500 text-sm sm:text-xs">
        &copy; 2025 Smart Quiz App. All rights reserved by Amara Fuad Nyei.
      </p>
    </div>
  );
}
