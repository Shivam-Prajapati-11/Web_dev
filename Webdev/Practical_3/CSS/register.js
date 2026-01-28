document.getElementById("submit").addEventListener("click", function () {
    // Name validation
    const name = document.getElementById("name").value.trim();
    if (name === "") {
        alert("Please enter your full name.");
        return false;
    }
    if (!/[a-zA-Z]/.test(name)) {
        alert("Name is must alphabetical.");
        return false;
    }
    // Email validation
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        alert("Please enter your email.");
        return false;
    }
    else if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }
    // Date of Birth validation
    const dob = document.getElementById("dob").value;
    if (dob === "") {
        alert("Please select your date of birth.");
        return false;
    }
    else {
        const dobDate = new Date(dob);
        const year = dobDate.getFullYear();

        if (year >= 2010) {
            alert("Your age must be grater than 18.");
            return false;
        }
    }
    // Username validation
    const username = document.getElementById("username").value.trim();
    if (username === "") {
        alert("Please set a username.");
        return false;
    }
    else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        alert("Username can only contain letters, numbers, and underscores.");
        return false;
    }
    // Password validation
    const password = document.getElementById("password").value;
    if (password === "") {
        alert("Please set a password.");
        return false;
    }
    else if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }
    // Gender validation
    const genderMale = document.getElementById("male").checked;
    const genderFemale = document.getElementById("female").checked;
    if (!genderMale && !genderFemale) {
        alert("Please select your gender.");
        return false;
    }
    // Gather input values
    const gender = genderMale ? "Male" : "Female";
    document.getElementById("display").innerHTML = `
    <h3>Registration Details</h3>
    <p>Name: ${name}</p>
    <p>Email: ${email}</p>
    <p>Date of Birth: ${dob}</p>
    <p>Username: ${username}</p>
    <p>Gender: ${gender}</p>`;

    console.log(name, email, dob, username, gender);
    console.log(document.getElementById("display").innerHTML);
    alert("Registration successful!");
    return false;
});
