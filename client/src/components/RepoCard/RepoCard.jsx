import {
  FaStar,
  FaCodeBranch,
  FaExternalLinkAlt,
  FaCircle
} from "react-icons/fa";

export default function RepoCard({ repo }) {

  return (

    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6">

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-xl font-bold text-blue-700">

            {repo.name}

          </h2>

          <p className="text-gray-600 mt-2">

            {repo.description || "No description available."}

          </p>

        </div>

      </div>

      <div className="flex flex-wrap gap-4 mt-6">

        <div className="flex items-center gap-2">

          <FaStar className="text-yellow-500" />

          <span>{repo.stargazers_count}</span>

        </div>

        <div className="flex items-center gap-2">

          <FaCodeBranch className="text-green-600" />

          <span>{repo.forks_count}</span>

        </div>

        <div className="flex items-center gap-2">

          <FaCircle className="text-blue-600 text-xs" />

          <span>

            {repo.language || "Unknown"}

          </span>

        </div>

      </div>

      <div className="mt-5">

        <p className="text-sm text-gray-500">

          Updated:

          {" "}

          {new Date(repo.updated_at).toLocaleDateString()}

        </p>

      </div>

      <a

        href={repo.html_url}

        target="_blank"

        rel="noreferrer"

        className="mt-6 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"

      >

        View Repository

        <FaExternalLinkAlt />

      </a>

    </div>

  );

}