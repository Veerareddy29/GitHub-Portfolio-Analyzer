import {
  FaHome,
  FaSearch,
  FaChartPie,
  FaRobot,
  FaGithub,
  FaSignOutAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar() {

  return (

    <div className="w-64 min-h-screen bg-slate-900 text-white shadow-xl">

      <div className="p-8 border-b border-slate-700">

        <FaGithub className="text-5xl text-blue-500 mb-3" />

        <h2 className="text-2xl font-bold">

          Dashboard

        </h2>

      </div>

      <nav className="p-5 space-y-3">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          <FaHome />

          Dashboard

        </Link>

        <Link
          to="/search"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          <FaSearch />

          Search

        </Link>

        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          <FaChartPie />

          Analytics

        </Link>

        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          <FaRobot />

          AI Review

        </Link>

        <button
          className="w-full mt-10 bg-red-600 hover:bg-red-700 rounded-lg px-4 py-3 flex items-center gap-3"
        >
          <FaSignOutAlt />

          Logout

        </button>

      </nav>

    </div>

  );

}