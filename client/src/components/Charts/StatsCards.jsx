import {
  FaUsers,
  FaBook,
  FaStar,
  FaCodeBranch
} from "react-icons/fa";

export default function StatsCards({ profile, analytics }) {

  if (!profile || !analytics) return null;

  const cards = [

    {
      title: "Followers",
      value: profile.followers,
      icon: <FaUsers className="text-4xl text-blue-600" />,
      color: "bg-blue-50"
    },

    {
      title: "Repositories",
      value: profile.public_repos,
      icon: <FaBook className="text-4xl text-green-600" />,
      color: "bg-green-50"
    },

    {
      title: "Stars",
      value: analytics.totalStars,
      icon: <FaStar className="text-4xl text-yellow-500" />,
      color: "bg-yellow-50"
    },

    {
      title: "Forks",
      value: analytics.totalForks,
      icon: <FaCodeBranch className="text-4xl text-purple-600" />,
      color: "bg-purple-50"
    }

  ];

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

      {cards.map((card, index) => (

        <div
          key={index}
          className={`${card.color} rounded-2xl shadow-lg p-6 hover:scale-105 transition`}
        >

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-600">

                {card.title}

              </h3>

              <h1 className="text-4xl font-bold mt-3">

                {card.value}

              </h1>

            </div>

            {card.icon}

          </div>

        </div>

      ))}

    </div>

  );

}