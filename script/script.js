
// Contact form

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Prevent multiple submissions

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.className = "sending";
    formStatus.textContent = "Sending your message...";

    // Set a timeout of 30 seconds

    const controller = new AbortController();

    const timeout = setTimeout(function () {
        controller.abort();
    }, 30000);

    try {

        // Collect form data

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Use the AJAX version of the form's endpoint

        const endpoint = form.action.replace(
            "https://formsubmit.co/",
            "https://formsubmit.co/ajax/"
        );

        // Send the message

        const response = await fetch(endpoint, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify(data),

            signal: controller.signal

        });

        const result = await response.json();

        // Check whether the message was sent successfully

        if (
            response.ok &&
            (result.success === true || result.success === "true")
        ) {

            formStatus.className = "success";

            formStatus.textContent =
                "Your message has been sent successfully!";

            form.reset();

        } else {

            throw new Error("Message submission failed.");

        }

    } catch (error) {

        formStatus.className = "error";

        if (error.name === "AbortError") {

            formStatus.textContent =
                "The request timed out. Delivery could not be confirmed.";

        } else {

            formStatus.textContent =
                "Unable to confirm delivery. Please try again later.";

        }

        console.error(error);

    } finally {

        // Restore the submit button

        clearTimeout(timeout);

        submitButton.disabled = false;

        submitButton.textContent = "Send message ↗";

    }

});
