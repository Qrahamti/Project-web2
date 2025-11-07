// Tailwind CSS import
import "../css/input.css";

// Swiper imports
import { Swiper } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Initialize Swiper
const swiper = new Swiper(".mySwiper", {
  modules: [Navigation, Pagination, Autoplay],
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Mobile menu toggle is handled in the page inline script to ensure
// proper DOM timing and accessibility (aria-expanded, Escape handling).
// Keeping the logic centralized there avoids duplicate listeners.
