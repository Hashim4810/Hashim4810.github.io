// ===============================================================
// 1. GREETING BASED ON THE TIME OF DAY
// ===============================================================
// Gets the current hour (0 to 23) and picks a greeting with
// if / else if / else, then shows it under the main heading.
function showGreeting() {
    var hour = new Date().getHours();
    var greeting;

    if (hour < 12) {
        greeting = "Good morning!";
    } else if (hour < 18) {
        greeting = "Good afternoon!";
    } else {
        greeting = "Good evening!";
    }

    document.getElementById("Greeting").innerHTML = greeting;
}

// ===============================================================
// 2. CURRENT YEAR IN THE FOOTER
// ===============================================================
// Puts this year into the footer, so the copyright date never
// needs to be updated by hand.
function showYear() {
    var year = new Date().getFullYear();
    document.getElementById("Year").innerHTML = year;
}

// ===============================================================
// 3. HIGHLIGHT THE CLICKED NAVBAR LINK
// ===============================================================
// "link" is the <a> that was clicked (passed in with "this").
// First remove the "active" class from every navbar link,
// then add it to the clicked one.
function setActive(link) {
    // All the links inside the navbar
    var navLinks = document.getElementsByClassName("Navbar")[0].getElementsByTagName("a");

    // Loop through every link and remove "active"
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].className = "";
    }

    // Highlight the link that was clicked
    link.className = "active";
}

// ===============================================================
// 4. CHECK THE CONTACT FORM BEFORE IT IS SENT
// ===============================================================
// Runs when SUBMIT is clicked. If a field is empty, or the email
// has no "@", it shows a message and returns false, which stops
// the form from being sent. If everything is filled in, it
// returns true and the form is sent.
function checkForm() {
    var name = document.getElementById("Name").value;
    var email = document.getElementById("Email").value;
    var message = document.getElementById("Message").value;
    var formMessage = document.getElementById("Form_Message");

    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.innerHTML = "Please fill in your name, email and message.";
        return false;
    } else if (email.indexOf("@") === -1) {
        // indexOf() returns -1 when the "@" is not found in the email
        formMessage.style.color = "red";
        formMessage.innerHTML = "Please enter a valid email address.";
        return false;
    } else {
        formMessage.style.color = "green";
        formMessage.innerHTML = "Thank you, " + name + "! Your message is on its way.";
        return true;
    }
}

// ===============================================================
// RUN WHEN THE PAGE LOADS
// ===============================================================
showGreeting();
showYear();