// Menu mobile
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

// Copiar e-mail ao clicar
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

// Efeito dinâmico de digitar, apagar e reescrever
const typedEl = document.getElementById("typed-role");
const roles = [
  "Estudante de Ciência e Tecnologia",
  "Estudante de Ciência da Computação",
  "Estudante de Ciência de Dados",
  "Estagiária de Dados no Itaú",
  "Apaixonada por Machine Learning",
  "Desenvolvedora de Sistemas",
];

if (typedEl) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function typeLoop() {
    const currentText = roles[roleIndex];

    if (isDeleting) {
      charIndex--;
      typedEl.textContent = currentText.substring(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, 380);
        return;
      }
      setTimeout(typeLoop, 32);
    } else {
      charIndex++;
      typedEl.textContent = currentText.substring(0, charIndex);

      if (charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 55);
    }
  }

  setTimeout(typeLoop, 1600);
}