import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer
} from "recharts";

export default function PortfolioScore({ aiReview }) {

  if (!aiReview) return null;

  const data = [

    {

      name: "Score",

      value: aiReview.portfolioScore,

      fill: "#16a34a"

    }

  ];

  return (

    <div className="bg-white rounded-2xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-8">

        Portfolio Score

      </h2>

      <ResponsiveContainer width="100%" height={320}>

        <RadialBarChart

          data={data}

          innerRadius="70%"

          outerRadius="100%"

          startAngle={180}

          endAngle={0}

        >

          <RadialBar

            dataKey="value"

            cornerRadius={15}

          />

        </RadialBarChart>

      </ResponsiveContainer>

      <h1 className="text-5xl text-center font-bold mt-5">

        {aiReview.portfolioScore}/100

      </h1>

    </div>

  );

}