document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // stop refresh

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;
       // Default Admin Account
const adminAccount = {
    name: "Admin",
    email: "admin@cems.com",
    password: "admin123",
    role: "Admin"
};
        let users = JSON.parse(localStorage.getItem("users")) || [];
users.push(adminAccount);

        const validUser = users.find(user =>
            user.email === email &&
            user.password === password &&
            user.role === role
        );

        if (!validUser) {
            alert("❌ Invalid email, password, or role!");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(validUser));

        if (role === "Student") {
            window.location.href = "student-dashboard.html";
        }
        else if (role === "Faculty") {
            window.location.href = "faculty-dashboard.html";
        }
        else {
            window.location.href = "admin-dashboard.html";
        }
    });

});