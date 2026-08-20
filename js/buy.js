    const submitBtn = document.getElementById("submit_demo");

    submitBtn.addEventListener("click", function () {

        const name = document.getElementById("demo_name").value.trim();
        const email = document.getElementById("demo_email").value.trim();
        const mobile = document.getElementById("demo_mobile").value.trim();
        const product = document.getElementById("demo_product").value;
        const message = document.getElementById("demo_message").value.trim();

        // Validation
        if (name === "") {
            alert("Enter your name");
            return;
        }

        if (email === "") {
            alert("Enter your email");
            return;
        }

        if (mobile === "") {
            alert("Enter your mobile number");
            return;
        }

        if (product === "") {
            alert("Select a product");
            return;
        }

        if (message === "") {
            alert("Enter your description");
            return;
        }

        // CAPTCHA Validation
        if (typeof grecaptcha !== "undefined") {
            if (grecaptcha.getResponse() === "") {
                alert("Please complete the CAPTCHA.");
                return;
            }
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";

        emailjs.send(
            "service_zvpbarf",
            "template_grtlseh",
            {
                demo_name: name,
                demo_email: email,
                demo_mobile: mobile,
                demo_product: product,
                demo_message: message
            }
        )
        .then(function () {

            alert("Request sent successfully!");

            document.getElementById("demo_form").reset();

            if (typeof grecaptcha !== "undefined") {
                grecaptcha.reset();
            }

            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Request';

        })
        .catch(function (error) {

            console.error(error);

            alert("Failed to send request.");

            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Request';

        });

    });