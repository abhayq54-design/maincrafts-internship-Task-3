// =====================================================
// PORTFOLIO JAVASCRIPT
// Abhay Tiwari Portfolio
// Features:
// 1. Dynamic Navbar on Scroll
// 2. Active Navigation Highlight
// 3. Contact Form Validation
// 4. Dark Mode Toggle with LocalStorage
// =====================================================


// ================= NAVBAR SCROLL EFFECT =================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");
    }

});


// ================= ACTIVE NAVIGATION =================

const currentPage =
window.location.pathname.split("/").pop();

const navLinks =
document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    const page =
    link.getAttribute("href");

    if (page === currentPage) {

        link.classList.add("active");
    }

});


// ================= DARK MODE =================

const themeToggle =
document.getElementById("theme-toggle");


if (themeToggle) {

    // Check saved theme

    const savedTheme =
    localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        themeToggle.innerHTML = "☀️";

    } else {

        themeToggle.innerHTML = "🌙";
    }


    // Toggle theme

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");


        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

            themeToggle.innerHTML = "☀️";

        } else {

            localStorage.setItem("theme", "light");

            themeToggle.innerHTML = "🌙";
        }

    });

}


// ================= CONTACT FORM VALIDATION =================

const form =
document.getElementById("contact-form");


if (form) {

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        let isValid = true;


        // Input fields

        const name =
        document.getElementById("name");

        const email =
        document.getElementById("email");

        const message =
        document.getElementById("message");


        // Error elements

        const nameError =
        document.getElementById("nameError");

        const emailError =
        document.getElementById("emailError");

        const messageError =
        document.getElementById("messageError");


        // Reset errors

        nameError.innerText = "";
        emailError.innerText = "";
        messageError.innerText = "";


        // ========== NAME VALIDATION ==========

        if (name.value.trim() === "") {

            nameError.innerText =
            "Please enter your name.";

            isValid = false;

        } else if (name.value.trim().length < 3) {

            nameError.innerText =
            "Name must contain at least 3 characters.";

            isValid = false;
        }


        // ========== EMAIL VALIDATION ==========

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (email.value.trim() === "") {

            emailError.innerText =
            "Please enter your email.";

            isValid = false;

        } else if (!emailPattern.test(email.value)) {

            emailError.innerText =
            "Please enter a valid email address.";

            isValid = false;
        }


        // ========== MESSAGE VALIDATION ==========

        if (message.value.trim() === "") {

            messageError.innerText =
            "Message cannot be empty.";

            isValid = false;

        } else if (message.value.trim().length < 10) {

            messageError.innerText =
            "Message should contain at least 10 characters.";

            isValid = false;
        }


        // ========== SUCCESS ==========

        if (isValid) {

            alert(
                "Thank you! Your message has been sent successfully."
            );

            form.reset();
        }

    });

}


// ================= PAGE LOADED MESSAGE =================

window.addEventListener("load", () => {

    console.log(
        "Abhay Tiwari Portfolio Loaded Successfully!"
    );

});