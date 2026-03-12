async function loginUser(event) {

  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {

      const response = await fetch("http://localhost:8080/api/users/login", {

          method: "POST",
          headers: {
              "Content-Type": "application/json"
          },

          body: JSON.stringify({
              email: email,
              password: password
          })

      });

      const data = await response.json();

      if (response.ok && data.success) {

          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("userEmail", email);

          window.location.href = "movies.html";

      } else {

          alert("Invalid email or password");

      }

  } catch (error) {

      console.error("Login error:", error);
      alert("Server error. Try again.");

  }
}