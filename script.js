const d = window.RESUME_DATA;
const $ = (selector) => document.querySelector(selector);
const make = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
};

function render() {
  document.title = `${d.name} | Portfolio`;
  $("#availability").textContent = d.availability;
  $("#hero-summary").textContent = d.heroSummary;
  $("#hero-location").textContent = d.location;
  $("#hero-degree").textContent = d.degreeShort;
  $("#current-study").textContent = d.currentStudy;
  $("#profile-text").textContent = d.profile;
  $("#contact-copy").textContent = d.contactCopy;
  $("#footer-name").textContent = d.name;
  $("#year").textContent = new Date().getFullYear();

  const email = `mailto:${d.email}`;
  $("#hero-email").href = email;
  $("#contact-email").href = email;

  d.interests.forEach(item => $("#interest-tags").append(make("span", "tag", item)));

  d.education.forEach((item, i) => {
    const row = make("article", "timeline-item reveal");
    const marker = make("div", "timeline-marker", String(i + 1).padStart(2, "0"));
    const body = make("div", "timeline-body");
    body.append(make("h3", "", item.qualification), make("p", "timeline-subject", item.subject),
      make("p", "muted", item.institution));
    if (item.detail) body.append(make("p", "detail", item.detail));
    row.append(marker, body, make("span", "timeline-date mono", item.period));
    $("#education-list").append(row);
  });

  d.experience.forEach((item, i) => {
    const article = make("article", "experience-item reveal");
    const top = make("div", "experience-top");
    const index = make("span", "experience-index mono", `0${i + 1}`);
    const title = make("div", "experience-title");
    title.append(make("h3", "", item.role), make("p", "organization", item.organization));
    top.append(index, title, make("span", "experience-period mono", `${item.period} · ${item.mode}`));
    const points = make("ul", "experience-points");
    item.points.forEach(p => points.append(make("li", "", p)));
    const tags = make("div", "tag-row");
    item.tags.forEach(t => tags.append(make("span", "tag tag-muted", t)));
    article.append(top, points, tags);
    $("#experience-list").append(article);
  });

  d.projects.forEach(item => {
    const card = make("article", "project-card reveal");
    const top = make("div", "project-card-top");
    top.append(make("span", "mono", item.number), make("span", "project-category", item.category));
    const visual = make("div", "project-visual");
    visual.innerHTML = `<span class="visual-line line-one"></span><span class="visual-line line-two"></span><span class="visual-core">+</span><span class="visual-caption">SYSTEM / ${item.number}</span>`;
    const content = make("div", "project-content");
    content.append(make("h3", "", item.title), make("p", "", item.description));
    const tags = make("div", "tag-row");
    item.stack.forEach(t => tags.append(make("span", "tag tag-muted", t)));
    content.append(tags);
    const link = make("a", "project-link", `${item.linkLabel} ↗`);
    link.href = item.link;
    if (item.link === "#") link.addEventListener("click", e => e.preventDefault());
    content.append(link);
    card.append(top, visual, content);
    $("#project-list").append(card);
  });

  d.leadership.forEach(item => {
    const card = make("article", "leadership-item reveal");
    card.append(make("p", "mono small-label", item.period), make("h3", "", item.role),
      make("p", "organization", item.organization), make("p", "muted", item.detail));
    $("#leadership-list").append(card);
  });

  d.skills.forEach(group => {
    const block = make("div", "skill-group reveal");
    block.append(make("p", "small-label mono", group.group));
    const tags = make("div", "tag-row");
    group.items.forEach(skill => tags.append(make("span", "tag", skill)));
    block.append(tags);
    $("#skills-list").append(block);
  });

  const links = $("#contact-links");
  const addLink = (label, url) => {
    if (!url || url === "#") return;
    const a = make("a", "", `${label} ↗`);
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    links.append(a);
  };
  addLink("LinkedIn", d.links.linkedin);
  addLink("GitHub", d.links.github);
  const phone = make("span", "", d.phone);
  phone.className = "contact-phone";
  links.append(phone);
}
render();

// Reveal content as it enters the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Mobile navigation
const menu = $(".menu-toggle");
const nav = $(".nav-links");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
  menu.textContent = "☰";
}));

// Subtle pointer glow; disabled for touch and reduced-motion users.
if (window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", (event) => {
    document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
  });
}