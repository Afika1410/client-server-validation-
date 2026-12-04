document.getElementById("myForm").onsubmit = function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || phone == "" || email == "" ||
        password == "" || confirmPassword == "") {

        alert("Please fill all fields");
    }

    else if (!/^[A-Za-z ]{3,}$/.test(name)) {

        alert("Enter valid name");
    }

    else if (!/^[0-9]{10}$/.test(phone)) {

        alert("Enter valid 10-digit phone number");
    }

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        alert("Enter valid email address");
    }

    else if (password.length < 8 ||
             !/[A-Z]/.test(password) ||
             !/[0-9]/.test(password) ||
             !/[!@#$%^&*]/.test(password)) {

        alert("Password must contain 8 characters, one uppercase letter, one number and one special character");
    }

    else if (password !== confirmPassword) {

        alert("Passwords do not match");
    }

    else {

        document.getElementById("message").innerHTML =
        "Registration Successful! Welcome to ShopEasy.";
    }
};