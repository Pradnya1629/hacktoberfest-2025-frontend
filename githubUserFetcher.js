async function getGitHubUser(username) {
  const url = `https://api.github.com/users/${username}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`User not found (Status: ${response.status})`);
    }

    const data = await response.json();

    console.log("User Found!");
    console.log("Name:", data.name || "No name available");
    console.log("Username:", data.login);
    console.log("Bio:", data.bio || "No bio provided");
    console.log("Followers:", data.followers);
    console.log("Following:", data.following);
    console.log("Profile URL:", data.html_url);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

getGitHubUser("octocat");
