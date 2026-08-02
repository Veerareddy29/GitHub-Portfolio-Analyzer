const githubAPI = require("../services/githubService");

const calculateAnalytics = require("../utils/analytics");

const generateAIReview = require("../utils/aiReview");

exports.getProfile = async (req, res) => {

    try {

        const { username } = req.params;

        const profileResponse = await githubAPI.get(

            `/users/${username}`

        );

        const repoResponse = await githubAPI.get(

            `/users/${username}/repos?per_page=100`

        );

        const analytics = calculateAnalytics(

            profileResponse.data,

            repoResponse.data

        );

        const aiReview = generateAIReview(

            profileResponse.data,

            repoResponse.data

        );

        res.json({

            profile: profileResponse.data,

            repos: repoResponse.data,

            analytics,

            aiReview

        });

    }

    catch (error) {

        res.status(404).json({

            message: "GitHub User Not Found"

        });

    }

};