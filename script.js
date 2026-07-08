const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let firstName = document.getElementById("firstname").value.trim();
    let lastName = document.getElementById("lastname").value.trim();
    let password = document.getElementById("password").value.trim();

    let savedFirst = localStorage.getItem("firstName");
    let savedLast = localStorage.getItem("lastName");
    let savedPassword = localStorage.getItem("password");

    if(firstName === "" || lastName === "" || password === ""){

        alert("Please fill all the fields.");

    }
    else if(
        firstName === savedFirst &&
        lastName === savedLast &&
        password === savedPassword
    ){

        window.location.href = "welcome.html";

    }
    else{

        alert("Invalid Login Credentials!");

    }

});

function forgotPassword() {

    let savedPassword = localStorage.getItem("password");

    if (savedPassword === null) {
        alert("No registered account found. Please register first.");
        return;
    }

    let newPassword = prompt("Enter your new password:");

    if (newPassword === null) {
        return;
    }

    newPassword = newPassword.trim();

    if (newPassword === "") {
        alert("Password cannot be empty.");
        return;
    }

    let confirmPassword = prompt("Re-enter your new password:");

    if (confirmPassword === null) {
        return;
    }

    confirmPassword = confirmPassword.trim();

    if (newPassword !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    localStorage.setItem("password", newPassword);

    alert("Password changed successfully!\nPlease login using your new password.");
}