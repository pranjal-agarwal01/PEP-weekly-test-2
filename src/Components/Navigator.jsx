import { useNavigate } from "react-router";

function Navigator() {
  const navigate = useNavigate();

  const questions = [
    { path: "/Q1", label: "Question 1" },
    { path: "/Q2", label: "Question 2" },
    { path: "/Q3", label: "Question 3" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-slate-800 mb-2 text-center tracking-tight">
          Navigator
        </h1>
        <p className="text-slate-500 text-center mb-8 text-sm">
          Choose a question to get started
        </p>

        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 p-8">
          <h2 className="text-lg font-semibold text-slate-700 mb-6 text-center">
            Navigation Links
          </h2>

          <div className="flex flex-col gap-3">
            {questions.map((q) => (
              <button
                key={q.path}
                className="w-full bg-violet-500 text-white font-medium py-3 px-4 rounded-xl hover:bg-violet-600 active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow-md"
                onClick={() => navigate(q.path)}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navigator;
