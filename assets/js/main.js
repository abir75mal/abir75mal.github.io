import { portfolio } from "./data.js";

const byId = (id) => document.getElementById(id);
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const text = (value) => escapeHtml(value);
const list = (items) =>
  `<ul>${items.map((item) => `<li>${text(item)}</li>`).join("")}</ul>`;

byId("hero-description").textContent = portfolio.hero;
byId("about-text").textContent = portfolio.about;
byId("year").textContent = new Date().getFullYear();
byId("resume-link").setAttribute("href", portfolio.resume);

byId("experience-list").innerHTML = portfolio.experience
  .map(
    (job) => `
  <article class="timeline-item"><div class="timeline-dot" aria-hidden="true"></div>
  <div class="experience-card"><div class="card-top"><div><p class="meta">${text(job.company)} · ${text(job.location)}</p><h3>${text(job.role)}</h3></div><span class="period">${text(job.period)}</span></div>${list(job.highlights)}</div></article>`,
  )
  .join("");

byId("skills-list").innerHTML = portfolio.skills
  .map(
    (skill) => `
  <article class="skill-card"><span class="skill-icon" aria-hidden="true">${text(skill.icon)}</span><h3>${text(skill.title)}</h3>${list(skill.items)}</article>`,
  )
  .join("");

byId("projects-list").innerHTML = portfolio.projects
  .map(
    (project) => `
  <article class="project-card"><span class="meta">${text(project.category)}</span><h3>${text(project.title)}</h3><p>${text(project.description)}</p><div class="tag-list">${project.tags.map((tag) => `<span>${text(tag)}</span>`).join("")}</div></article>`,
  )
  .join("");

byId("education-list").innerHTML = portfolio.education
  .map(
    (item) => `
  <article class="education-card"><span class="period">${text(item.period)}</span><h3>${text(item.degree)}</h3><p class="meta">${text(item.school)}</p><p>${text(item.details)}</p></article>`,
  )
  .join("");

const email = `mailto:${encodeURIComponent(portfolio.email)}`;
byId("contact-links").innerHTML =
  `<a class="button button-primary" href="${email}">✉ Email me</a><a class="button button-outline" href="${text(portfolio.github)}" target="_blank" rel="noopener noreferrer">↗ GitHub</a>`;

const toggle = document.querySelector(".menu-toggle");
const nav = byId("site-nav");
function closeMenu() {
  toggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}
toggle.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeMenu();
});

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries, current) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          current.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(
      ".timeline-item, .skill-card, .project-card, .education-card",
    )
    .forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
}
