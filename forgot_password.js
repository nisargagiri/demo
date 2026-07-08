const form = document.getElementById("forgotForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let username = document.getElementById("username").value.trim();

    if(username === ""){

        alert("Please enter your username.");

        return;
    }

    // Generate a random password
    let password = "Pass" + Math.floor(Math.random() * 10000);

    document.getElementById("newPassword").innerHTML =
    "Your New Password is: <br><br><span style='color:green'>" + password + "</span>";

});