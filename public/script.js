document.addEventListener("DOMContentLoaded", function () {
  // Theme toggle functionality
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  const icon = themeToggle.querySelector("i");

  // Check for saved user preference or prefer color scheme
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Apply theme based on saved preference or system preference
  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    html.classList.add("dark");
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

  // Função de rolagem suave personalizada
  function smoothScrollTo(targetY, duration = 1000) {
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
      mobileMenu.classList.remove("translate-x-full");
      document.body.classList.add("overflow-hidden");
    });

    closeMenu.addEventListener("click", function () {
      mobileMenu.classList.add("translate-x-full");
      document.body.classList.remove("overflow-hidden");
    });

    //close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.add("translate-x-full");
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

  // add scroll events for header shadow an reveal animations
  const header = document.querySelector("header");
  const sections = document.querySelectorAll("section");

  function checkScroll() {
    //header shadow
    if (window.scrollY > 0) {
      header.classList.add("shadow-md");
    } else {
      header.classList.remove("shadow-md");
    }

    //reveal animations for sections
    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (sectionTop < windowHeight * 0.85) {
        section.classList.add("opacity-100", "translate-y-0");
        section.classList.remove("opacity-0", "translate-y-4");
      } else {
        section.classList.remove("reveal");
      }
    });
  }

  window.addEventListener("scroll", checkScroll);
  //run on page load
  checkScroll();

  //add intersection observer for animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-4");
        //stop observing once the animations
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  //terminal animation
  const terminalContainer = document.getElementById("terminal-container");
  const terminalContent = document.querySelector(".terminal-content");
  const commandSpan = document.querySelector(".command-text");

  if (terminalContainer && terminalContent && commandSpan) {
    const commandText = "git clone https://github.com/alxnvitoriano/projects";
    let i = 0;
    const typeCommand = () => {
      if (i < commandText.length) {
        commandSpan.textContent += commandText.charAt(i);
        i++;
        setTimeout(typeCommand, 50);
      } else {
        //add blinkng cursor after typing
        const cursor = document.createElement("span");
        cursor.className =
          "inline-block w-2 h-5 bg-gray900 dark:bg-white ml-1 animate-blink align-middle";
        terminalContent.appendChild(cursor);
      }
    };

    //start typing after a delay
    setTimeout(typeCommand, 1000);
  } else {
    //fallback for original terminal structure
    const terminal = document.querySelector(".terminal-body");
    if (terminal) {
      const commandText = terminal.querySelector(".command").textContent;
      terminal.querySelector(".command").textContent = "";

      let i = 0;
      const typeCommand = () => {
        if (i < commandText.length) {
          terminal.querySelector(".command").textContent +=
            commandText.charAt(i);
          i++;
          setTimeout(typeCommand, 50);
        } else {
          //add blinking cursor after typing
          terminal
            .querySelector(".command")
            .insertAdjacentHTML(
              "afterend",
              '<span class="animate-blink">_</span>'
            );
        }
      };

      //start typing after a delay
      setTimeout(typeCommand, 1000);
    }
  }
});
