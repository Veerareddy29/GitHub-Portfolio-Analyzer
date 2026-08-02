import {
  FaMapMarkerAlt,
  FaBuilding,
  FaLink,
  FaUsers,
  FaBook
} from "react-icons/fa";

export default function ProfileCard({ profile }) {

  if (!profile) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">

      <div className="flex flex-col md:flex-row gap-8">

        <img
          src={profile.avatar_url}
          alt={profile.login}
          className="w-40 h-40 rounded-full border-4 border-blue-500 shadow-lg"
        />

        <div className="flex-1">

          <h2 className="text-3xl font-bold">

            {profile.name || profile.login}

          </h2>

          <p className="text-blue-600 text-lg mt-2">

            @{profile.login}

          </p>

          <p className="mt-5 text-gray-700">

            {profile.bio || "No bio available."}

          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-6">

            <div className="flex items-center gap-3">
              <FaBuilding className="text-blue-500" />
              <span>{profile.company || "N/A"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-red-500" />
              <span>{profile.location || "N/A"}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaLink className="text-green-500" />
              <a
                href={profile.blog}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                {profile.blog || "No Website"}
              </a>
            </div>

          </div>

          <div className="grid grid-cols-3 gap-6 mt-8">

            <div className="bg-blue-50 rounded-xl p-5 text-center">

              <FaUsers className="mx-auto text-blue-600 text-3xl mb-2" />

              <h3 className="text-2xl font-bold">

                {profile.followers}

              </h3>

              <p>Followers</p>

            </div>

            <div className="bg-green-50 rounded-xl p-5 text-center">

              <FaUsers className="mx-auto text-green-600 text-3xl mb-2" />

              <h3 className="text-2xl font-bold">

                {profile.following}

              </h3>

              <p>Following</p>

            </div>

            <div className="bg-purple-50 rounded-xl p-5 text-center">

              <FaBook className="mx-auto text-purple-600 text-3xl mb-2" />

              <h3 className="text-2xl font-bold">

                {profile.public_repos}

              </h3>

              <p>Repositories</p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );

}