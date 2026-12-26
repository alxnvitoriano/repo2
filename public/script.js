document.addEventListener("DOMContentLoaded", function () {
  // Theme toggle functionality
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  const icon = themeToggle.querySelector("i");

  // The theme itself is applied in <head>, before the first paint
  if (html.classList.contains("dark")) {
    icon.classList.replace("fa-moon", "fa-sun");
    document
      .querySelector("meta[name='theme-color']")
      .setAttribute("content", "#000000");
  }

  // Toggle theme when button is clicked
  themeToggle.addEventListener("click", function () {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "dark");
      document
        .querySelector("meta[name='theme-color']")
        .setAttribute("content", "#000000");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "light");
      document
        .querySelector("meta[name='theme-color']")
        .setAttribute("content", "#0070f3");
    }
  });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Função de rolagem suave personalizada
  function smoothScrollTo(targetY, duration = 1000) {
    if (reducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    let startTime = null;

    function animation(currentTime) {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic

      window.scrollTo(0, startY + distance * ease);

      if (elapsed < duration) {
        requestAnimationFrame(animation);
      }
    }

    requestAnimationFrame(animation);
  }

  //mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const closeMenu = document.getElementById("closeMenu");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && closeMenu && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      mobileMenu.classList.remove("translate-x-full", "invisible");
      document.body.classList.add("overflow-hidden");
    });

    closeMenu.addEventListener("click", function () {
      mobileMenu.classList.add("translate-x-full", "invisible");
      document.body.classList.remove("overflow-hidden");
    });

    //close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.add("translate-x-full", "invisible");
        document.body.classList.remove("overflow-hidden");
      });
    });
  }
  // Smooth scrolling for anchor links
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (!targetElement) return;

      e.preventDefault();

      const header = document.querySelector("header");
      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      smoothScrollTo(targetPosition, 500); // duração em milissegundos
    });
  });

  // Header shadow
  const header = document.querySelector("header");
  const updateHeader = () =>
    header.classList.toggle("shadow-md", window.scrollY > 0);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Reveal each block once, when it enters the screen
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  document
    .querySelectorAll("[data-reveal]")
    .forEach((el) => revealObserver.observe(el));

  // Looping illustrations only play while they are on screen
  const liveObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) =>
      entry.target.classList.toggle("playing", entry.isIntersecting)
    );
  });
  document
    .querySelectorAll("[data-live]")
    .forEach((el) => liveObserver.observe(el));

  // Project galleries: advance on their own until the visitor picks a screen
  document.querySelectorAll(".gallery").forEach((gallery) => {
    const images = [...gallery.querySelectorAll(".shots img")];
    const buttons = [...gallery.querySelectorAll(".shot-tabs button")];
    let current = 0;
    let visible = false;
    let hovering = false;

    const show = (index) => {
      current = index;
      images.forEach((img, i) => img.classList.toggle("is-active", i === index));
      buttons.forEach((btn, i) =>
        btn.setAttribute("aria-pressed", String(i === index))
      );
    };

    const timer = reducedMotion
      ? null
      : setInterval(() => {
          if (visible && !hovering) show((current + 1) % images.length);
        }, 4000);

    buttons.forEach((btn, i) =>
      btn.addEventListener("click", () => {
        clearInterval(timer);
        show(i);
      })
    );
    gallery.addEventListener("mouseenter", () => (hovering = true));
    gallery.addEventListener("mouseleave", () => (hovering = false));
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        // hidden screens would otherwise stay unloaded until they are shown
        if (visible) images.forEach((img) => (img.loading = "eager"));
      },
      { threshold: 0.4 }
    ).observe(gallery);
  });

  // Terminal animation
  const terminal = document.getElementById("terminal");
  const session = [
    ["whoami", "alan-vitoriano: full stack software engineer"],
    ["ls projects/", "mucurifood  casa-do-velinho"],
    ["git clone https://github.com/alxnvitoriano/delivery-and-tracker", ""],
  ];
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function runTerminal() {
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    if (!reducedMotion) await wait(900);

    for (const [command, output] of session) {
      const line = document.createElement("p");
      const prompt = document.createElement("span");
      const typed = document.createElement("span");
      prompt.className = "prompt";
      prompt.textContent = "$ ";
      line.append(prompt, typed, cursor);
      terminal.append(line);

      for (const char of command) {
        typed.textContent += char;
        if (!reducedMotion) await wait(38);
      }
      if (!reducedMotion) await wait(350);

      if (output) {
        const result = document.createElement("p");
        result.className = "output";
        result.textContent = output;
        terminal.append(result);
        if (!reducedMotion) await wait(500);
      }
    }
  }
  runTerminal();
});
