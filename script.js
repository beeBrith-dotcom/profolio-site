function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

// Contact form (mailto fallback)
function handleContact() {
  const inputs = document.querySelectorAll(".form-input, .form-textarea");
  const name = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const msg = inputs[2].value.trim();
  if (!name || !email || !msg) {
    alert("Please fill in all fields.");
    return;
  }
  const subject = encodeURIComponent(`Portfolio Enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.location.href = `mailto:zainirfan769@gmail.com?subject=${subject}&body=${body}`;
}

// Fade-in on scroll
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
