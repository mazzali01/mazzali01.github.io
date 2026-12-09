// Luz de fundo que segue o mouse suavemente
let targetX = window.innerWidth * 0.5;
let targetY = window.innerHeight * 0.35;
let currentX = targetX;
let currentY = targetY;

window.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateMouseGlow() {
  currentX += (targetX - currentX) * 0.14;
  currentY += (targetY - currentY) * 0.14;

  document.documentElement.style.setProperty("--mouse-x", `${currentX.toFixed(1)}px`);
  document.documentElement.style.setProperty("--mouse-y", `${currentY.toFixed(1)}px`);

  requestAnimationFrame(animateMouseGlow);
}

animateMouseGlow();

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

// Transição fade contínua entre perfil.jpeg -> perfil1.jpeg -> perfil2.jpeg -> perfil1.jpeg
const avatarImgs = Array.from(document.querySelectorAll(".avatar-img"));
const avatarFallback = document.getElementById("avatar-fallback");

if (avatarImgs.length > 0) {
  const loadedState = [true, true, true];

  avatarImgs.forEach((img, idx) => {
    img.addEventListener("error", () => {
      loadedState[idx] = false;
      img.style.display = "none";

      if (!loadedState.some(Boolean) && avatarFallback) {
        avatarFallback.style.display = "flex";
      }
    });
  });

  const sequence = [0, 1, 2, 1];
  let step = 0;

  setInterval(() => {
    const available = sequence.filter((idx) => loadedState[idx]);
    if (available.length <= 1) return;

    step = (step + 1) % sequence.length;
    while (!loadedState[sequence[step]]) {
      step = (step + 1) % sequence.length;
    }

    const activeIdx = sequence[step];
    avatarImgs.forEach((img, idx) => {
      img.classList.toggle("is-visible", idx === activeIdx);
    });
  }, 4000);
}

// Efeito dinâmico: mantém "Estudante de " entre os cursos e apaga tudo nas demais frases
const typedEl = document.getElementById("typed-role");
const roles = [
  "Estudante de Ciência e Tecnologia",
  "Estudante de Ciência da Computação",
  "Estudante de Ciência de Dados",
  "Estagiária de Dados no Itaú",
  "Apaixonada por Machine Learning",
  "Desenvolvedora de Sistemas",
];
const SHARED_PREFIX = "Estudante de ";

if (typedEl) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  function getStopIndex(currentText, nextText) {
    if (
      currentText.startsWith(SHARED_PREFIX) &&
      nextText.startsWith(SHARED_PREFIX)
    ) {
      return SHARED_PREFIX.length;
    }
    return 0;
  }

  function typeLoop() {
    const currentText = roles[roleIndex];
    const nextIndex = (roleIndex + 1) % roles.length;
    const nextText = roles[nextIndex];

    if (isDeleting) {
      const stopAt = getStopIndex(currentText, nextText);
      charIndex--;
      typedEl.textContent = currentText.substring(0, charIndex);

      if (charIndex <= stopAt) {
        isDeleting = false;
        roleIndex = nextIndex;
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