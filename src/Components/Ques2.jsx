import { useState } from "react";
import { Link } from "react-router-dom";

function Ques2() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    if (e.key !== "Enter") return;

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
      const userRes = await fetch(`https://api.github.com/users/${username}`);

      if (!userRes.ok) {
        throw new Error("User not found");
      }

      const userData = await userRes.json();
      setUser(userData);

      const reposRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`,
      );
      const reposData = await reposRes.json();
      setRepos(reposData);
    } catch (err) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 bg-gradient-to-b from-slate-50 to-slate-100">
      <Link
        to="/"
        className="absolute top-6 left-6 text-slate-500 hover:text-violet-600 font-medium text-sm transition-colors"
      >
        ← Back to Navigator
      </Link>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-2 text-center">
          GitHub Lookup
        </h1>
        <p className="text-slate-500 text-center mb-8 text-sm">
          Enter a username and press Enter
        </p>

        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleSearch}
          className="w-full px-5 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent shadow-sm"
        />

        {loading && (
          <p className="mt-6 text-slate-500 text-center font-medium">Loading…</p>
        )}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center font-medium">
            {error}
          </div>
        )}

        {user && (
          <div className="mt-8 bg-white rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200/80 overflow-hidden">
            <div className="p-6 flex flex-col sm:flex-row gap-6 items-start">
              <img
                src={user.avatar_url}
                alt={user.login}
                width="96"
                height="96"
                className="rounded-2xl ring-2 ring-slate-200 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-2xl font-bold text-slate-800">{user.name || user.login}</p>
                <p className="text-slate-500 text-sm mt-0.5">@{user.login}</p>
                {user.bio && (
                  <p className="text-slate-600 mt-3 leading-relaxed">{user.bio}</p>
                )}
                <p className="text-slate-500 mt-3 text-sm font-medium">
                  Followers: {user.followers}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-3">
                Latest Repositories
              </h3>
              {repos.length > 0 ? (
                <ul className="space-y-2">
                  {repos.map((repo) => (
                    <li key={repo.id}>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block py-2 px-3 rounded-lg text-violet-600 font-medium hover:bg-violet-50 transition-colors"
                      >
                        {repo.name}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500 text-sm">No repositories found</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Ques2;
