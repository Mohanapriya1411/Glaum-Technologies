/*=========================================
        EMAIL JS INITIALIZE
=========================================*/
(function () {
    emailjs.init({
        publicKey: "EFP-I6Dn7r3bMAxfa"
    });
})();

/*=========================================
        CONTACT FORM VALIDATION
=========================================*/

const contactForm = document.getElementById("contact_form");

const nameInput = document.getElementById("chat_name");
const emailInput = document.getElementById("chat_email");
const mobileInput = document.getElementById("chat_mobile");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("chat_message");

const errorBox = document.getElementById("contacterrorMsg");

/*=========================================
        SHOW ERROR
=========================================*/

function showError(message) {

    errorBox.innerHTML = message;
    errorBox.style.display = "block";

    errorBox.style.background = "#ffe5e5";
    errorBox.style.color = "#d60000";
    errorBox.style.padding = "12px";
    errorBox.style.borderRadius = "8px";
    errorBox.style.marginBottom = "20px";

    errorBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/*=========================================
        CLEAR ERROR
=========================================*/

function clearError() {
    errorBox.innerHTML = "";
    errorBox.style.display = "none";
}

/*=========================================
        EMAIL VALIDATION
=========================================*/

function isEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/*=========================================
        MOBILE VALIDATION
=========================================*/

function isMobile(number) {
    return /^[6-9]\d{9}$/.test(number);
}

/*=========================================
        FORM SUBMIT
=========================================*/

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    clearError();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const mobile = mobileInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    /* Name */

    if (name.length < 3) {
        showError("Please enter your full name.");
        nameInput.focus();
        return;
    }

    /* Email */

    if (!isEmail(email)) {
        showError("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    /* Mobile */

    if (!isMobile(mobile)) {
        showError("Please enter a valid 10-digit mobile number.");
        mobileInput.focus();
        return;
    }

    /* Subject */

    if (subject.length < 3) {
        showError("Please enter the subject.");
        subjectInput.focus();
        return;
    }

    /* Message */

    if (message.length < 10) {
        showError("Message should contain at least 10 characters.");
        messageInput.focus();
        return;
    }

    /* reCAPTCHA */

    const captcha = grecaptcha.getResponse();

    if (captcha.length === 0) {
        showError("Please verify that you are not a robot.");
        return;
    }

    /* Disable Button */

    const submitBtn = document.getElementById("submit_contact");

    submitBtn.disabled = true;
    submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending...';

    /* EmailJS */

    emailjs
        .send("service_zvpbarf", "template_ko89swj", {
            chat_name: name,
            chat_email: email,
            chat_mobile: mobile,
            subject: subject,
            chat_message: message
        })
        .then(function () {

            Swal.fire({
                icon: "success",
                title: "Message Sent!",
                text: "Thank you for contacting us. We'll get back to you shortly.",
                confirmButtonColor: "#FFC107"
            });

            contactForm.reset();
            grecaptcha.reset();

        })
        .catch(function (error) {

            console.log(error);

            Swal.fire({
                icon: "error",
                title: "Oops!",
                text: "Unable to send your message. Please try again."
            });

        })
        .finally(function () {

            submitBtn.disabled = false;
            submitBtn.innerHTML =
                '<i class="fas fa-paper-plane"></i> Send Message';

        });

});