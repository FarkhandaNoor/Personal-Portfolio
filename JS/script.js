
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
