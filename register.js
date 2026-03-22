document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault(); // stop refresh

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const userExists = users.some(user => user.email === email);

        if (userExists) {
            alert("⚠ User already registered. Please login.");
            return;
        }

        const newUser = { name, email, password, role };
        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("✅ Registration successful!");
        form.reset();
    });

});