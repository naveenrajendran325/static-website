// Keep the small interactions native and dependency-free.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingForm = document.querySelector(".booking-form");
const bookingFeedback = document.querySelector(".booking-feedback");
const newsletterForm = document.querySelector(".newsletter-form");
const newsletterFeedback = document.querySelector("#newsletter-feedback");
const progressBar = document.querySelector(".scroll-progress");

function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.querySelectorAll("[data-booking-open]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    closeNavigation();
    bookingFeedback.textContent = "";
    bookingDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => bookingDialog.close());

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const arrival = bookingForm.elements.arrival.value;
  const departure = bookingForm.elements.departure.value;
  if (departure <= arrival) {
    bookingForm.elements.departure.setCustomValidity("Please choose a day after your arrival.");
    bookingForm.elements.departure.reportValidity();
    bookingForm.elements.departure.setCustomValidity("");
    return;
  }

  bookingFeedback.textContent = "Thanks for your interest. This demo doesn’t send or store your enquiry.";
  bookingForm.reset();
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!newsletterForm.reportValidity()) return;
  newsletterFeedback.textContent = "Thanks for your interest. This demo doesn’t send or store your email.";
  newsletterForm.reset();
});

// Reveal content as it enters the viewport, with a graceful fallback for older browsers.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Keep the decorative reading-progress line in sync without blocking scroll events.
let scrollUpdatePending = false;
window.addEventListener("scroll", () => {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(progress, 100)}%`;
    scrollUpdatePending = false;
  });
}, { passive: true });

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
