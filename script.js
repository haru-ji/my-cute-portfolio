(() => {
  "use strict";

  // footer year
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // copy email to clipboard
  const copyButton = document.querySelector("[data-copy]");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.copy;
      const original = copyButton.textContent;

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.append(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }

      copyButton.textContent = "copied! ♡";
      setTimeout(() => {
        copyButton.textContent = original;
      }, 1600);
    });
  }

  // gallery lightbox
  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const closeButton = lightbox?.querySelector(".lightbox-close");

  if (lightbox && lightboxImage && typeof lightbox.showModal === "function") {
    document.querySelectorAll(".project img").forEach((image) => {
      image.addEventListener("click", () => {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
      });
    });

    closeButton?.addEventListener("click", () => lightbox.close());

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
    });
  }
  // soft click for buttons
  const clickSound = new Audio("Audio/click.wav");
  clickSound.preload = "auto";
  clickSound.volume = 0.35;

  document.addEventListener("click", (event) => {
    const control = event.target.closest?.(
      "button, a.btn, .nav a, .project-link, .socials a"
    );
    if (!control) return;

    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
  });
})();
