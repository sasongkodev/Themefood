/* FROSTONIA - main.js */
(function () {
  "use strict";

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const iconOpen = document.getElementById("iconOpen");
  const iconClose = document.getElementById("iconClose");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      iconOpen.classList.toggle("hidden", !isHidden);
      iconClose.classList.toggle("hidden", isHidden);
    });
  }

  // ---- Carousel ----
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const panels = Array.from(carousel.querySelectorAll(".panel"));
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    const counter = carousel.querySelector("[data-carousel-counter]");
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const AUTOPLAY_MS = 6000;

    let index = 0;
    let timer = null;

    const pad = (n) => String(n).padStart(2, "0");

    function updateCounter() {
      if (counter) counter.textContent = pad(index + 1) + " / " + pad(panels.length);
    }

    function activate(i, direction) {
      const nextIndex = (i + panels.length) % panels.length;
      panels[index].classList.remove("is-active");
      dots[index] && dots[index].classList.remove("is-active");
      index = nextIndex;
      panels[index].classList.add("is-active");
      dots[index] && dots[index].classList.add("is-active");
      dots[index] && dots[index].classList.add("w-8");
      dots.forEach((d, di) => di !== index && d.classList.remove("w-8"));
      updateCounter();
    }

    function next() {
      activate(index + 1);
    }
    function prev() {
      activate(index - 1);
    }

    function start() {
      stop();
      timer = setInterval(next, AUTOPLAY_MS);
    }
    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    nextBtn && nextBtn.addEventListener("click", (e) => {
      e.preventDefault();
      next();
      start();
    });
    prevBtn && prevBtn.addEventListener("click", (e) => {
      e.preventDefault();
      prev();
      start();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.preventDefault();
        activate(Number(dot.dataset.index));
        start();
      });
    });

    // Pause on hover / touch
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);

    // Keyboard
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
        start();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
        start();
      }
    });

    // Touch swipe
    let startX = 0;
    carousel.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    carousel.addEventListener(
      "touchend",
      (e) => {
        const endX = e.changedTouches[0].screenX;
        const delta = endX - startX;
        if (Math.abs(delta) > 60) {
          delta < 0 ? next() : prev();
          start();
        }
      },
      { passive: true }
    );

    updateCounter();
    start();
  }

  // ---- Scroll reveal ----
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // ---- Navbar scroll state ----
  const navbar = document.getElementById("navbar");
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle(
        "shadow-[0_10px_30px_-20px_rgba(10,21,36,0.4)]",
        window.scrollY > 10
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();