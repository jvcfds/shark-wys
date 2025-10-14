import React, { useEffect, useState } from "react";
import WysiwygEditor from "./components/WysiwygEditor";

export default function App() {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ||
      (!localStorage.getItem("theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            🦈 <span className="text-sky-500">Shark</span> WYS
          </h1>
          <button
            onClick={() => setDark(!dark)}
            aria-label="Alternar tema"
            className="flex items-center justify-center w-8 h-8 rounded-full 
                       border border-gray-300 dark:border-gray-700 
                       hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-xl p-4 sm:p-6">
          <WysiwygEditor />
        </div>
      </div>
    </div>
  );
}
