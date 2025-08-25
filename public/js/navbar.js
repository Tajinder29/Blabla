document.addEventListener("DOMContentLoaded", async () => {
  const usernameDiv = document.getElementById("usernameDiv");
  const token = localStorage.getItem("token");

  if (token) {
    try {
      const res = await fetch("/auth/me", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        }
      });
      const data = await res.json();
      if (res.ok) {
        usernameDiv.textContent = data.username;
      }
    } catch (err) {
      console.log(err);
    }
  }

  document.querySelector(".user-profile").addEventListener("click", () => {
    if (token) {
      window.location.href = '/profile';
    } else {
      alert("Please login to your profile");
      window.location.href = '/login';
    }
  });
});
