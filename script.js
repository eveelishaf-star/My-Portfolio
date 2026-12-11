
document.addEventListener("DOMContentLoaded", loadPortfolio);

async function loadPortfolio() {

    const loading = document.getElementById("loading");
    const errorMessage = document.getElementById("error-message");

    try {

        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to load portfolio data.");
        }

        const data = await response.json();

        renderPortfolio(data);

        loading.hidden = true;

    } catch (error) {

        loading.hidden = true;

        errorMessage.hidden = false;
        errorMessage.textContent =
            "Sorry! We couldn't load the portfolio. Please try again.";

        console.error("Portfolio Error:", error);
    }
}


function renderPortfolio(data) {

    renderHero(data.personalInfo);
    renderAbout(data.personalInfo);
    renderSkills(data.skills);
    renderProjects(data.projects);
    renderEducation(data.education);
    renderContact(data.contact, data.socialLinks);
    renderFooter(data.footer);
}


function renderHero(info) {

    document.getElementById("hero-content").innerHTML = `
        <img src="${info.profileImage}" alt="${info.name}">
        <h1>Hello, I'm ${info.name}</h1>
        <h2>${info.title}</h2>
        <p>${info.tagline}</p>
        <a href="#about">Learn More About Me</a>
    `;
}


function renderAbout(info) {

    document.getElementById("about-content").innerHTML = `
        <p>${info.about}</p>

        <h3>My Interests</h3>

        <ul>
            ${info.interests.map(interest =>
                `<li>${interest}</li>`
            ).join("")}
        </ul>

        <h3>My Goals</h3>
        <p>${info.goals}</p>
    `;
}


function renderSkills(skills) {

    document.getElementById("skills-container").innerHTML =
        skills.map(skill => `
            <article class="skill-card">
                <h3>${skill.category}</h3>

                <ul>
                    ${skill.items.map(item =>
                        `<li>${item}</li>`
                    ).join("")}
                </ul>
            </article>
        `).join("");
}


function renderProjects(projects) {
    const container = document.getElementById("projects-container");
    const filters = document.getElementById("project-filters");

    const categories = ["All", ...new Set(projects.map(project => project.category))];

    filters.innerHTML = categories.map(category => `
        <button class="filter-btn" data-category="${category}">
            ${category}
        </button>
    `).join("");

    function displayProjects(category) {
        const filteredProjects = category === "All"
            ? projects
            : projects.filter(project => project.category === category);

        container.innerHTML = filteredProjects.map(project => `
            <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank">View Project</a>
            </div>
        `).join("");
    }

    
filters.addEventListener("click", function(event) {
    if (event.target.classList.contains("filter-btn")) {
        document.querySelectorAll(".filter-btn").forEach(button => {
            button.classList.remove("active");
        });

        event.target.classList.add("active");

        displayProjects(event.target.dataset.category);
    }
});

filters.querySelector('[data-category="All"]').classList.add("active");

}


function renderEducation(education) {

    document.getElementById("education-container").innerHTML =
        education.map(item => `
            <article class="education-card">
                <h3>${item.institution}</h3>
                <h4>${item.program}</h4>
                <p>${item.year}</p>
                <p>${item.description}</p>
            </article>
        `).join("");
}


function renderContact(contact, socialLinks) {

    document.getElementById("contact-content").innerHTML = `
        <p>${contact.message}</p>

        <p>Email:
            <a href="mailto:${contact.email}">
                ${contact.email}
            </a>
        </p>

        <div>
            ${socialLinks.map(social => `
                <a href="${social.url}"
                   target="_blank"
                   rel="noopener noreferrer">
                    ${social.name}
                </a>
            `).join(" | ")}
        </div>
    `;
}


function renderFooter(footer) {

    document.getElementById("footer-content").innerHTML = `
        <p>${footer.copyright}</p>
    `;
}

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "☀️ Light Mode";
        } else {
            themeToggle.textContent = "🌙 Dark Mode";
        }
    });
}


const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav-menu");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");  
        });
    });
}


const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
