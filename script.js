
/* =================================
   1. TYPING ANIMATION
================================= */

const typingElement = document.getElementById("typing");

if (typingElement) {

    const words = [
        "Web Developer",
        "Frontend Developer",
        "UI Designer",
        "Creative Coder"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingElement.textContent =
            currentWord.substring(0, charIndex);

        let speed = isDeleting ? 60 : 120;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 1500;
            isDeleting = true;
        }

        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


/* =================================
   2. DARK / LIGHT MODE
================================= */

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }

    });
}


/* =================================
   3. MOBILE NAVBAR
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });

    });
}


/* =================================
   4. CONTACT FORM
   FORMSUBMIT
================================= */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        formStatus.textContent = "Sending message...";

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/shilpyyadav103@gmail.com",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        message: message,
                        _subject: "New Portfolio Message"
                    })
                }
            );

            const data = await response.json();

            if (response.ok && data.success) {

                formStatus.textContent =
                    "Message sent successfully!";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    "Message failed. Please try again.";

                console.log(data);
            }

        } catch (error) {

            console.error(error);

            formStatus.textContent =
                "Network error. Please try again.";

        }

    });
}


/* =================================
   5. SCROLL TO TOP
================================= */

const topButton = document.getElementById("top-btn");

if (topButton) {

    window.addEventListener("scroll", function () {

        topButton.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}


/* =================================
   6. SCROLL REVEAL
================================= */

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .contact"
);

if ("IntersectionObserver" in window) {

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("active");
    });

}

console.log("Portfolio JavaScript loaded successfully!");
