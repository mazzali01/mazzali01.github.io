const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const copyEmailBtn = document.getElementById("copy-email-btn");
const emailText = document.getElementById("email-text");

if (copyEmailBtn && emailText) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      emailText.textContent = "E-mail copiado!";
      setTimeout(() => {
        emailText.textContent = email;
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}