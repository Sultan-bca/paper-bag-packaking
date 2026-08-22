document.addEventListener("DOMContentLoaded", function () {

    /* ================= MOBILE MENU ================= */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            navLinks.classList.toggle("show");

        });

    }


    /* ================= FAQ ================= */

    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem = this.parentElement;

            /* Close other FAQ items */

            document.querySelectorAll(".faq-item").forEach(function (item) {

                if (item !== currentItem) {
                    item.classList.remove("active");
                }

            });

            /* Open / Close clicked item */

            currentItem.classList.toggle("active");

        });

    });


    /* ================= CONTACT FORM ================= */

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");


    if (contactForm && formMessage) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();


            /* Get values */

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();


            /* Email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            /* Remove old classes */

            formMessage.classList.remove("success", "error");


            /* ================= VALIDATION ================= */


            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                service === "" ||
                message === ""
            ) {

                showMessage(
                    "Please fill in all the required fields.",
                    "error"
                );

                return;

            }


            if (!emailPattern.test(email)) {

                showMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            if (phone.length < 10) {

                showMessage(
                    "Please enter a valid phone number.",
                    "error"
                );

                return;

            }


            /* ================= SUCCESS ================= */

            showMessage(
                "Your inquiry has been submitted successfully!",
                "success"
            );


            /* Reset form */

            contactForm.reset();

        });


        /* ================= SHOW MESSAGE FUNCTION ================= */

        function showMessage(text, type) {

            /* Clear previous timer */

            clearTimeout(window.messageTimer);


            /* Set message */

            formMessage.textContent = text;


            /* Remove old classes */

            formMessage.classList.remove("success", "error");


            /* Add current type */

            formMessage.classList.add(type);


            /* Show message */

            formMessage.style.display = "block";


            /* Automatically hide after 3 seconds */

            window.messageTimer = setTimeout(function () {

                formMessage.style.display = "none";

                formMessage.classList.remove(
                    "success",
                    "error"
                );

            }, 3000);

        }

    }

});