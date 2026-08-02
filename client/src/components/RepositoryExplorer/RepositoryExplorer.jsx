import { useState } from "react";
import RepoCard from "../RepoCard/RepoCard";

export default function RepositoryExplorer({ repos }) {

  const [search, setSearch] = useState("");

  if (!repos) return null;

  const filteredRepos = repos.filter(repo =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="mt-10">

      <div className="bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-3xl font-bold">

          Repository Explorer

        </h2>

        <input

          type="text"

          placeholder="Search repository..."

          className="w-full mt-6 border rounded-xl px-5 py-3"

          value={search}

          onChange={(e)=>setSearch(e.target.value)}

        />

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

        {

          filteredRepos.map(repo=>(

            <RepoCard

              key={repo.id}

              repo={repo}

            />

          ))

        }

      </div>

    </div>

  );

}