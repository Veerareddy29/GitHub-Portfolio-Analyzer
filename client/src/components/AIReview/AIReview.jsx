import {
  FaRobot,
  FaCheckCircle,
  FaExclamationTriangle,
  FaLightbulb,
  FaTrophy
} from "react-icons/fa";

export default function AIReview({ aiReview }) {

  if (!aiReview) return null;

  const score = aiReview.portfolioScore;

  let grade = "A+";
  let color = "text-green-600";

  if (score < 90) {
    grade = "A";
    color = "text-green-500";
  }

  if (score < 80) {
    grade = "B";
    color = "text-blue-600";
  }

  if (score < 70) {
    grade = "C";
    color = "text-yellow-600";
  }

  if (score < 60) {
    grade = "D";
    color = "text-red-600";
  }

  return (

    <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">

      <div className="flex items-center gap-4 mb-8">

        <FaRobot className="text-5xl text-blue-600" />

        <div>

          <h2 className="text-3xl font-bold">

            AI Portfolio Review

          </h2>

          <p className="text-gray-600">

            AI generated analysis of your GitHub portfolio

          </p>

        </div>

      </div>

      {/* Score */}

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-blue-50 rounded-xl p-8 text-center">

          <h3 className="text-xl font-semibold">

            Portfolio Score

          </h3>

          <h1 className="text-6xl font-bold text-blue-600 mt-5">

            {score}

          </h1>

          <p className="text-gray-500 mt-2">

            out of 100

          </p>

        </div>

        <div className="bg-green-50 rounded-xl p-8 text-center">

          <FaTrophy className="mx-auto text-5xl text-yellow-500" />

          <h3 className="text-xl font-semibold mt-4">

            Portfolio Grade

          </h3>

          <h1 className={`text-6xl font-bold mt-3 ${color}`}>

            {grade}

          </h1>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <div className="bg-red-50 rounded-xl p-6">

          <div className="flex items-center gap-3">

            <FaExclamationTriangle className="text-red-600 text-2xl" />

            <h3 className="text-xl font-bold">

              Missing License

            </h3>

          </div>

          <h1 className="text-4xl font-bold mt-5">

            {aiReview.licenseMissing}

          </h1>

        </div>

        <div className="bg-yellow-50 rounded-xl p-6">

          <div className="flex items-center gap-3">

            <FaExclamationTriangle className="text-yellow-600 text-2xl" />

            <h3 className="text-xl font-bold">

              Inactive Repositories

            </h3>

          </div>

          <h1 className="text-4xl font-bold mt-5">

            {aiReview.inactiveRepos}

          </h1>

        </div>

      </div>

      {/* Suggestions */}

      <div className="mt-10">

        <div className="flex items-center gap-3">

          <FaLightbulb className="text-yellow-500 text-3xl" />

          <h2 className="text-2xl font-bold">

            AI Suggestions

          </h2>

        </div>

        <div className="mt-6 space-y-4">

          {aiReview.suggestions.map((item, index) => (

            <div
              key={index}
              className="flex items-start gap-3 bg-gray-50 rounded-xl p-5"
            >

              <FaCheckCircle className="text-green-600 mt-1" />

              <p className="text-gray-700">

                {item}

              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}