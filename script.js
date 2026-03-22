document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth' });
  });
});



function loginUser(event) {
    event.preventDefault(); // stop refresh

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    // Get saved users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const validUser = users.find(user =>
        user.email === email &&
        user.password === password &&
        user.role === role
    );

    if (!validUser) {
        alert("Invalid email, password, or role!");
        return;
    }

    // Save logged-in user
    localStorage.setItem("currentUser", JSON.stringify(validUser));

    // Redirect by role
    if (role === "Student") {
        window.location.href = "student-dashboard.html";
    }
    else if (role === "Faculty") {
        window.location.href = "faculty-dashboard.html";
    }
    else if (role === "Admin") {
        window.location.href = "admin-dashboard.html";
    }
}

