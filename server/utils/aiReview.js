function generateAIReview(profile, repos) {

    let score = 100;
    let inactiveRepos = 0;
    let licenseMissing = 0;
    const suggestions = [];

    repos.forEach(repo => {

        if (!repo.description) {
            score -= 2;
        }

        if (!repo.license) {
            score -= 2;
            licenseMissing++;
        }

        if (repo.size < 5) {
            inactiveRepos++;
        }

    });

    if (profile.followers < 5) {
        score -= 5;
        suggestions.push("Increase GitHub activity to gain followers.");
    }

    if (profile.public_repos < 5) {
        score -= 10;
        suggestions.push("Create more public repositories.");
    }

    if (licenseMissing > 0) {
        suggestions.push(`Add LICENSE files to ${licenseMissing} repositories.`);
    }

    if (inactiveRepos > 0) {
        suggestions.push(`${inactiveRepos} repositories appear inactive.`);
    }

    suggestions.push("Write detailed README files.");
    suggestions.push("Pin your best repositories.");
    suggestions.push("Add screenshots to projects.");

    if (score < 0) score = 0;

    return {
        portfolioScore: score,
        inactiveRepos,
        licenseMissing,
        suggestions
    };

}

module.exports = generateAIReview;