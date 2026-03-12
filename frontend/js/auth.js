function checkLogin() {

  const loginStatus = localStorage.getItem("isLoggedIn");

  if (loginStatus === "true") {

      window.location.href = "movies.html";

  } else {

      alert("Please login or register first");

      window.location.href = "login.html";
  }
}