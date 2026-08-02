import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import API from "../services/api";
import ProfileCard from "../components/ProfileCard/ProfileCard";
import StatsCards from "../components/Charts/StatsCards";
import LanguagePieChart from "../components/Charts/LanguagePieChart";
import StarsBarChart from "../components/Charts/StarsBarChart";
import PortfolioScore from "../components/Charts/PortfolioScore";
import AIReview from "../components/AIReview/AIReview";
import RepositoryExplorer from "../components/RepositoryExplorer/RepositoryExplorer";


export default function Dashboard() {

  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [repos, setRepos] = useState([]);
  const [aiReview, setAiReview] = useState(null);

  const handleSearch = async (name) => {

  setUsername(name);

  try {

    const res = await API.get(`/github/${name}`);

    setProfile(res.data.profile);
    setAnalytics(res.data.analytics);
    setRepos(res.data.repos);
    setAiReview(res.data.aiReview);

  } catch (err) {

    alert("GitHub User Not Found");

    console.log(err);

  }

};

  return (

    <div className="min-h-screen bg-slate-100">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-10">

          <SearchBar onSearch={handleSearch} />

          <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-3xl font-bold">

              Welcome 👋

            </h2>

            <p className="text-gray-600 mt-3">

              Search any GitHub profile to view analytics,
              repositories and AI-powered portfolio review.

            </p>

            {username && (

              <div className="mt-8 bg-blue-100 border border-blue-300 rounded-xl p-5">

                <h3 className="text-xl font-semibold text-blue-700">

                  Searching for:

                </h3>

                <p className="text-2xl font-bold mt-2">

                  {username}

                </p>

              </div>

            )}

          </div>

           <ProfileCard profile={profile} />
           <StatsCards
                profile={profile}
                analytics={analytics}
            />
            <div className="grid lg:grid-cols-2 gap-8 mt-8">

                <LanguagePieChart analytics={analytics}/>

                <StarsBarChart repos={repos}/>

            </div>

            <div className="mt-8">

                <PortfolioScore aiReview={aiReview}/>

            </div>
            <AIReview aiReview={aiReview} />
            <RepositoryExplorer repos={repos} />
        </main>

      </div>

    </div>

  );

}