
document.addEventListener("DOMContentLoaded", () => {
  const introScreen = document.getElementById("introScreen");
  const siteWrapper = document.getElementById("siteWrapper");
  const envelope = document.getElementById("envelope");
  const openLetterButton = document.getElementById("openLetter");

  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");

  const petalLayer = document.getElementById("petalLayer");

  // ==========================================
  // 1. OPENING ENVELOPE
  // ==========================================

  let introOpened = false;

  function openIntro() {
    if (introOpened) return;
    introOpened = true;

    envelope.classList.add("opened");
    openLetterButton.textContent = "Sending love your way... ♡";

    setTimeout(() => {
      introScreen.classList.add("closed");
      siteWrapper.classList.add("ready");

      setTimeout(() => {
        introScreen.style.display = "none";
        startPetals();
        handleScroll();
      }, 950);
    }, 1100);
  }

  openLetterButton.addEventListener("click", openIntro);
  envelope.addEventListener("click", openIntro);

  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openIntro();
    }
  });

  // ==========================================
  // 2. FLOATING PETALS
  // ==========================================

  let petalInterval = null;

  function createPetal() {
    if (!petalLayer || petalLayer.children.length > 22) return;

    const petal = document.createElement("span");
    petal.className = "petal";

    const left = Math.random() * 100;
    const duration = 9 + Math.random() * 9;
    const size = 6 + Math.random() * 8;

    petal.style.left = `${left}%`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.4}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * 2}s`;

    petalLayer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, (duration + 3) * 1000);
  }

  function startPetals() {
    if (petalInterval) return;

    for (let i = 0; i < 9; i++) {
      setTimeout(createPetal, i * 250);
    }

    petalInterval = setInterval(createPetal, 800);
  }

  // ==========================================
  // 3. MOBILE NAVIGATION
  // ==========================================

  function closeMenu() {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navItems.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // ==========================================
  // 4. HEADER SCROLL EFFECT
  // ==========================================

  function handleScroll() {
    const scrollPosition = window.scrollY;

    header.classList.toggle("scrolled", scrollPosition > 40);
    backToTop.classList.toggle("visible", scrollPosition > 500);

    updateActiveNavigation();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  // ==========================================
  // 5. ACTIVE NAVIGATION
  // ==========================================

  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach((section) => {
      const top = section.offsetTop - 160;
      const bottom = top + section.offsetHeight;

      if (window.scrollY >= top && window.scrollY < bottom) {
        currentSection = section.id;
      }
    });

    navItems.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${currentSection}`;

      link.classList.toggle("active", isActive);
    });
  }

  // ==========================================
  // 6. BACK TO TOP
  // ==========================================

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ==========================================
  // 7. SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // ==========================================
  // 8. REASONS WHY YOU ARE SPECIAL
  // ==========================================

  const reasons = [
    "Because you became someone I can never replace.",
    "Because your presence became a beautiful part of my life.",
    "Because you taught me more than what any textbook could.",
    "Because your words have stayed with me.",
    "Because you made ordinary conversations feel special.",
    "Because you gave me memories I will always treasure.",
    "Because I admire the person you are.",
    "Because your guidance means more than I can explain.",
    "Because you have a special place in my heart.",
    "Because you helped make learning meaningful.",
    "Because even a little conversation with you can make my day.",
    "Because I respect you beyond words.",
    "Because you inspired me in ways you may never realise.",
    "Because you became someone I genuinely look up to.",
    "Because I remember the little things.",
    "Because the word 'beta' once made me feel so warm and happy.",
    "Because you are part of memories I never want to lose.",
    "Because I wish happiness and peace for you.",
    "Because I am grateful that our paths crossed.",
    "Because you are simply you, and that is special enough."
  ];

  const reasonText = document.getElementById("reasonText");
  const reasonCount = document.getElementById("reasonCount");
  const reasonNumber = document.getElementById("reasonNumber");
  const reasonDots = document.getElementById("reasonDots");

  const prevReason = document.getElementById("prevReason");
  const nextReason = document.getElementById("nextReason");
  const reasonDisplay = document.querySelector(".reason-display");

  let currentReason = 0;

  function formatNumber(number) {
    return String(number).padStart(2, "0");
  }

  function renderReasonDots() {
    reasonDots.innerHTML = "";

    reasons.forEach((_, index) => {
      const dot = document.createElement("button");

      dot.className = "reason-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Show reason ${index + 1}`);

      dot.addEventListener("click", () => {
        showReason(index);
      });

      reasonDots.appendChild(dot);
    });
  }

  function showReason(index) {
    currentReason = (index + reasons.length) % reasons.length;

    reasonDisplay.classList.add("changing");

    setTimeout(() => {
      reasonText.textContent = reasons[currentReason];
      reasonCount.textContent = formatNumber(currentReason + 1);
      reasonNumber.textContent =
        `${formatNumber(currentReason + 1)} / ${formatNumber(reasons.length)}`;

      const dots = reasonDots.querySelectorAll(".reason-dot");

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentReason);
        dot.setAttribute(
          "aria-current",
          dotIndex === currentReason ? "step" : "false"
        );
      });

      reasonDisplay.classList.remove("changing");
    }, 200);
  }

  prevReason.addEventListener("click", () => {
    showReason(currentReason - 1);
  });

  nextReason.addEventListener("click", () => {
    showReason(currentReason + 1);
  });

  renderReasonDots();
  showReason(0);

  // ==========================================
  // 9. INITIAL STATE
  // ==========================================

  document.getElementById("year").textContent =
    new Date().getFullYear();

  handleScroll();
});
