const form = document.getElementById("registerForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let first = document.getElementById("regFirst").value.trim();
    let last = document.getElementById("regLast").value.trim();
    let username = document.getElementById("regUsername").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let phone = document.getElementById("regPhone").value.trim();
    let password = document.getElementById("regPassword").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    if(first === "" || last === "" || username === "" || email === "" || phone === "" || password === "" || confirmPassword === ""){

        alert("Please fill all the fields.");
        return;
    }

    if(phone.length !== 10 || isNaN(phone)){

        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    if(password !== confirmPassword){

        alert("Passwords do not match.");
        return;
    }

    // Save details
    localStorage.setItem("firstName", first);
    localStorage.setItem("lastName", last);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("password", password);

    alert("Registration Successful!");

    window.location.href = "index.html";
});