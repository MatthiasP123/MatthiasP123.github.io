const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = document.getElementById("submit-button");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.className = "sending";
    formStatus.textContent = "Sending your message...";

    try {

        const response = await fetch(form.action, {

            method: "POST",

            body: new FormData(form),

            headers: {
                "Accept": "application/json"
            },

            signal: AbortSignal.timeout(20000)

        });

        if (response.ok) {

            formStatus.className = "success";
            formStatus.textContent =
                "Your message has been sent successfully!";

            form.reset();

        } else {

            const result = await response.json();

            console.error("HTTP status:", response.status);
            console.error("Formspree response:", result);

            throw new Error(
                result.errors?.map(error => error.message).join(", ")
                || "Submission failed"
            );

        }

    } catch (error) {

        formStatus.className = "error";
        formStatus.textContent =
            "Unable to confirm delivery. Please try again later.";

        console.error(error);

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Send message ↗";

    }

})