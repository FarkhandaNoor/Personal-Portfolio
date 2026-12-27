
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
        const response = await fetch("https://personal-portfolio-server-lake-eight.vercel.app/api/contact", {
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

// ===== BACK TO TOP BUTTON =====

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ===== ACTIVE NAVIGATION LINK =====

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});

// ===== MOBILE NAVIGATION =====

const menuToggle = document.getElementById("menu-toggle");
const mobileNavLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    mobileNavLinks.classList.toggle("show");

    const isOpen = mobileNavLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu after clicking a navigation link

mobileNavLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function () {
        mobileNavLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });

});

/* ===== CURSOR-RESPONSIVE FLOATING DUST ===== */

const dustCanvas = document.createElement("canvas");
dustCanvas.id = "dust-canvas";
document.body.prepend(dustCanvas);

const ctx = dustCanvas.getContext("2d");

let dustParticles = [];

let mouse = {
    x: -1000,
    y: -1000
};

const interactionRadius = 150;

function resizeDustCanvas() {
    dustCanvas.width = window.innerWidth;
    dustCanvas.height = window.innerHeight;

    dustParticles = [];

    const particleCount = Math.min(
        Math.floor(window.innerWidth / 12),
        100
    );

    for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * dustCanvas.width;
        const y = Math.random() * dustCanvas.height;

        dustParticles.push({
            x: x,
            y: y,

            homeX: x,
            homeY: y,

            size: Math.random() * 2 + 1,
            vx: 0,
            vy: 0,

            floatSpeed: Math.random() * 0.25 + 0.1,
            opacity: Math.random() * 0.45 + 0.25
        });
    }
}

// Track cursor
document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});


document.addEventListener("mouseleave", () => {
    mouse.x = -1000;
    mouse.y = -1000;
});

function animateDust() {
    ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);

    dustParticles.forEach(particle => {

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        // Scatter particles away from cursor
        if (distance < interactionRadius && distance > 0) {

            const force =
                (1 - distance / interactionRadius) * 2;

            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
        }

        // Pull particles back towards their home positions
        const homeDX = particle.homeX - particle.x;
        const homeDY = particle.homeY - particle.y;

        particle.vx += homeDX * 0.012;
        particle.vy += homeDY * 0.012;

        // Add gentle floating movement
        particle.vy += -particle.floatSpeed * 0.015;

        // Apply friction
        particle.vx *= 0.94;
        particle.vy *= 0.94;

        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Draw particle
        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(121, 91, 69, ${particle.opacity})`;

        ctx.fill();
    });

    requestAnimationFrame(animateDust);
}

if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    resizeDustCanvas();
    animateDust();

    window.addEventListener("resize", resizeDustCanvas);
}

/* ===== HIDE DUST WHEN SCROLLING PAST HERO ===== */

const dustCanvasElement = document.getElementById("dust-canvas");
const aboutSection = document.getElementById("about");

if (dustCanvasElement && aboutSection) {

    window.addEventListener("scroll", () => {

        const aboutPosition = aboutSection.getBoundingClientRect().top;

        if (aboutPosition <= window.innerHeight * 0.7) {
            dustCanvasElement.classList.add("hidden");
        } else {
            dustCanvasElement.classList.remove("hidden");
        }

    });

}


/* ===== PROJECT CASE STUDY BACK BUTTON ===== */

const projectBackButton = document.getElementById("back-button");

let previousProjectPosition = null;

// Remember the project card before opening its case study
document.querySelectorAll(
    '.project-card a[href^="#case-study-"]'
).forEach(link => {

    link.addEventListener("click", function () {

        const projectCard = this.closest(".project-card");

        previousProjectPosition =
            projectCard.getBoundingClientRect().top + window.scrollY;

        projectBackButton.classList.add("show");

    });

});

// Return to the project card
projectBackButton.addEventListener("click", function () {

    if (previousProjectPosition === null) return;

    window.scrollTo({
        top: previousProjectPosition,
        behavior: "smooth"
    });

    projectBackButton.classList.remove("show");

    previousProjectPosition = null;

});
