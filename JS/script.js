
/* ===== PROJECT FILTERS ===== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjectsMessage = document.getElementById("no-projects");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category
        const selectedFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter projects
        let visibleProjects = 0;

        projectCards.forEach(card => {

            const projectCategory = card.dataset.category;

            if (
                selectedFilter === "all" ||
                projectCategory === selectedFilter
            ) {
                card.hidden = false;
                visibleProjects++;
            } else {
                card.hidden = true;
            }

        });

        // Show message if no projects match
        noProjectsMessage.hidden = visibleProjects !== 0;

    });

});
// ===== CONTACT FORM SUBMISSION =====

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
    };

    const submitButton = contactForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
        const response = await fetch("http://localhost:3000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        formMessage.textContent = result.message;
        contactForm.reset();

    } catch (error) {
        formMessage.textContent =
            error.message || "Unable to send your message. Please try again.";
    }

    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
});