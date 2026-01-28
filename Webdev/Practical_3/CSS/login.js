function check_input() {
    // Username validation
    const username = document.getElementById("username").value.trim();
    if (username === "") {
        alert("Please Enter a username.");
        return false;
    }
    else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        alert("Username can only contain letters, numbers, and underscores.");
        return false;
    }

    // Password validation
    const password = document.getElementById("password").value;
    if (password === "") {
        alert("Please Enter a password.");
        return false;
    }
    else if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }
}
