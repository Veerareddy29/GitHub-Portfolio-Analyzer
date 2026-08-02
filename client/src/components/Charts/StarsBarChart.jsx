import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function StarsBarChart({ repos }) {

  if (!repos) return null;

  const data = [...repos]

    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count
    )

    .slice(0, 5)

    .map(repo => ({

      name: repo.name,

      stars: repo.stargazers_count

    }));

  return (

    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">

        Top Starred Repositories

      </h2>

      <ResponsiveContainer width="100%" height={320}>

        <BarChart data={data}>

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="stars"
            fill="#2563eb"
            radius={[8,8,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}