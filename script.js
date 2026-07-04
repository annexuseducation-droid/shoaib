/* ===========================================
   Dr. Shoaib Latif Website
   script.js
===========================================*/

// ===============================
// Wait until page loads
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Medical Website Loaded Successfully");

    initializeAppointmentForm();

    initializeUrgentMessageForm();

    createBackToTopButton();

    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);

});


// ======================================
// Appointment Form
// ======================================

function initializeAppointmentForm() {

    const form = document.getElementById("appointmentForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value.trim();

        const email = form.querySelector('input[type="email"]').value.trim();

        const phone = form.querySelector('input[type="tel"]').value.trim();

        const date = form.querySelector('input[type="date"]').value;

        const time = form.querySelector('input[type="time"]').value;

        if (name === "" || email === "" || phone === "" || date === "" || time === "") {

            showNotification("Please fill in all required fields.", "#dc3545");

            return;

        }

        showNotification("Appointment request submitted successfully!", "#198754");

        console.log({
            Patient: name,
            Email: email,
            Phone: phone,
            Date: date,
            Time: time
        });

        form.reset();

    });

}


// ======================================
// Urgent Message Form
// ======================================

function initializeUrgentMessageForm() {

    const form = document.getElementById("messageForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        showNotification("Your urgent message has been received.", "#0d6efd");

        form.reset();

    });

}


// ======================================
// Notification
// ======================================

function showNotification(message, color) {

    const note = document.createElement("div");

    note.innerText = message;

    note.style.position = "fixed";
    note.style.top = "20px";
    note.style.right = "20px";
    note.style.background = color;
    note.style.color = "#fff";
    note.style.padding = "15px 25px";
    note.style.borderRadius = "8px";
    note.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";
    note.style.zIndex = "99999";
    note.style.fontWeight = "600";

    document.body.appendChild(note);

    setTimeout(function () {

        note.style.opacity = "0";

        note.style.transition = "0.5s";

    }, 2500);

    setTimeout(function () {

        note.remove();

    }, 3000);

}


// ======================================
// Back To Top Button
// ======================================

function createBackToTopButton() {

    const btn = document.createElement("button");

    btn.innerHTML = "↑";

    btn.id = "topBtn";

    btn.style.position = "fixed";
    btn.style.bottom = "30px";
    btn.style.right = "30px";
    btn.style.width = "50px";
    btn.style.height = "50px";
    btn.style.borderRadius = "50%";
    btn.style.background = "#0d6efd";
    btn.style.color = "#fff";
    btn.style.fontSize = "22px";
    btn.style.border = "none";
    btn.style.cursor = "pointer";
    btn.style.display = "none";
    btn.style.zIndex = "999";

    document.body.appendChild(btn);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            btn.style.display = "block";

        } else {

            btn.style.display = "none";

        }

    });

    btn.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// ======================================
// Scroll Animation
// ======================================

function revealOnScroll() {

    const elements = document.querySelectorAll(".card, .review, .faq-item, form, .about img");

    const trigger = window.innerHeight - 120;

    elements.forEach(function (element) {

        const top = element.getBoundingClientRect().top;

        if (top < trigger) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        } else {

            element.style.opacity = "0";

            element.style.transform = "translateY(40px)";

        }

    });

}


// ======================================
// Navbar Shadow
// ======================================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.08)";

    }

});


// ======================================
// Smooth Navigation
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ======================================
// Current Year in Footer
// ======================================

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML =
        `© ${year} Dr. Shoaib Latif | Medicine Specialist | Sadiq Hospital, Sargodha`;

}


// ======================================
// Welcome Message
// ======================================

setTimeout(function () {

    showNotification(

        "Welcome to Dr. Shoaib Latif's Official Website",

        "#0d6efd"

    );

}, 1200);