async function registerUser(event) {

  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const response = await fetch("http://localhost:8080/api/users/register", {

      method: "POST",
      headers: {
          "Content-Type": "application/json"
      },

      body: JSON.stringify({
          name,
          email,
          password
      })
  });

  const data = await response.json();

  if (data.success) {

      alert("Registration successful!");
      window.location.href = "login.html";

  } else {

      alert("Registration failed");

  }
}