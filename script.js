
// ====== SETTINGS ======
// Replace with the company's real email address.
// The contact form opens the visitor's email app addressed to this address.
const COMPANY_EMAIL = "mgumbapaul.com";

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

mainNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form -> opens email app
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const reply = document.getElementById("reply").value.trim();
  const topic = document.getElementById("topic").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !reply || !message) {
    note.textContent = "Please fill in your name, contact and message.";
    note.className = "form-note error";
    return;
  }

  const subject = encodeURIComponent("Website enquiry: " + topic);
  const body = encodeURIComponent(
    `Name: ${name}\nContact: ${reply}\nInterested in: ${topic}\n\n${message}`
  );

  window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;

  note.textContent = "Thank you! Your email app should open to send the message.";
  note.className = "form-note";
  form.reset();
});
