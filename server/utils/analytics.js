function calculateAnalytics(profile, repos) {

    const languages = {};
    let totalStars = 0;
    let totalForks = 0;

    repos.forEach(repo => {

        totalStars += repo.stargazers_count;
        totalForks += repo.forks_count;

        if (repo.language) {

            languages[repo.language] =
                (languages[repo.language] || 0) + 1;

        }

    });

    return {
        totalStars,
        totalForks,
        totalRepos: repos.length,
        languages
    };

}
module.exports = calculateAnalytics;