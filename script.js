const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const year = document.querySelector("#year");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

function setNav(open) {
  header.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}

if (toggle && header) {
  toggle.addEventListener("click", () => {
    setNav(!header.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });
}

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      status.hidden = false;
      status.textContent = "Name, email, and a short note are required.";
      return;
    }

    const subject = encodeURIComponent(`Facilitated Solutions intro — ${name}`);
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, `Company: ${company || "—"}`, "", message].join(
        "\n"
      )
    );

    status.hidden = false;
    status.textContent = "Opening your email app…";
    window.location.href = `mailto:kreichner@gmail.com?subject=${subject}&body=${body}`;
  });
}
