import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Ques1() {
  const [catFact, setCatFact] = useState("");

  useEffect(() => {
    handleNewFact();
  }, []);

  const handleNewFact = () => {
    fetch("https://catfact.ninja/fact")
      .then((response) => response.json())
      .then((data) => setCatFact(data.fact))
      .catch((error) => console.error("Error fetching cat fact:", error));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-amber-50/80 to-slate-50">
      <Link
        to="/"
        className="absolute top-6 left-6 text-slate-500 hover:text-violet-600 font-medium text-sm transition-colors"
      >
        ← Back to Navigator
      </Link>
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 p-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-4xl" aria-hidden>🐱</span>
            <h2 className="text-2xl font-bold text-slate-800">
              Random Cat Fact
            </h2>
          </div>
          <p className="text-slate-600 text-center text-lg leading-relaxed mb-8 min-h-[4rem]">
            {catFact || "Loading…"}
          </p>

          <button
            onClick={handleNewFact}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
          >
            Get New Cat Fact
          </button>
        </div>
      </div>
    </div>
  );
}

export default Ques1;
