import Navbar from "../components/Navbar/Navbar";
import { Link } from "react-router-dom";
import {
  FaRobot,
  FaGithub,
  FaChartPie,
  FaFilePdf
} from "react-icons/fa";

export default function Home() {

  const cards = [

    {

      icon: <FaGithub className="text-5xl text-blue-600" />,

      title: "GitHub Analysis",

      text: "Analyze repositories, stars and developer activity."

    },

    {

      icon: <FaChartPie className="text-5xl text-green-600" />,

      title: "Analytics",

      text: "Beautiful charts and portfolio statistics."

    },

    {

      icon: <FaRobot className="text-5xl text-purple-600" />,

      title: "AI Review",

      text: "Receive intelligent portfolio recommendations."

    },

    {

      icon: <FaFilePdf className="text-5xl text-red-600" />,

      title: "PDF Reports",

      text: "Download professional GitHub reports."

    }

  ];

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 py-24">

        <div className="text-center">

          <h1 className="text-6xl font-bold text-white">

            GitHub Portfolio Analyzer

          </h1>

          <p className="text-gray-300 mt-8 text-xl">

            Analyze any GitHub developer profile with AI-powered insights.

          </p>

          <div className="mt-10">

            <Link to="/register">

              <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-white font-semibold">

                Get Started

              </button>

            </Link>

          </div>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">

          {

            cards.map((card, index) => (

              <div
                key={index}
                className="bg-white rounded-2xl shadow-xl p-8 hover:-translate-y-2 transition"
              >

                {card.icon}

                <h2 className="text-2xl font-bold mt-6">

                  {card.title}

                </h2>

                <p className="mt-4 text-gray-600">

                  {card.text}

                </p>

              </div>

            ))

          }

        </div>

      </div>

    </div>

  );

}