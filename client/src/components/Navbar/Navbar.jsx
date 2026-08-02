import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <FaGithub className="text-4xl text-blue-500" />

          <div>

            <h1 className="text-2xl font-bold">

              GitHub Portfolio Analyzer

            </h1>

            <p className="text-sm text-gray-300">

              AI Powered Developer Insights

            </p>

          </div>

        </Link>

        <div className="space-x-3">

          <Link to="/login">

            <button className="px-5 py-2 rounded-lg border border-white hover:bg-white hover:text-slate-900 transition">

              Login

            </button>

          </Link>

          <Link to="/register">

            <button className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition">

              Register

            </button>

          </Link>

        </div>

      </div>
    </nav>
  );
}