document.addEventListener("DOMContentLoaded", () => {
  // Inisialisasi AOS
  if (window.AOS) {
    AOS.init({
      duration: 1000, // Durasi animasi (1 detik)
      once: true, // Animasi hanya jalan sekali saat di-scroll
      offset: 120, // Jarak pemicu animasi dari layar
    });
  }

  // Mobile menu toggle
  const menuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      menuButton.setAttribute("aria-expanded", String(!isOpen));
    });

    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // A/B testing sederhana untuk copy promo
  const promoPill = document.getElementById("promo-variant-pill");
  const promoHeading = document.getElementById("promo-heading");
  const promoSubheading = document.getElementById("promo-subheading");
  if (promoPill && promoHeading && promoSubheading) {
    const VARIANT_KEY = "onamigiriPromoVariant";
    const params = new URLSearchParams(window.location.search);
    const forcedVariant = params.get("variant");
    const normalizedVariant =
      forcedVariant && (forcedVariant.toLowerCase() === "a" || forcedVariant.toLowerCase() === "b")
        ? forcedVariant.toLowerCase()
        : null;

    const savedVariant = localStorage.getItem(VARIANT_KEY);
    const activeVariant =
      normalizedVariant || savedVariant || (Math.random() < 0.5 ? "a" : "b");
    localStorage.setItem(VARIANT_KEY, activeVariant);

    const variants = {
      a: {
        pill: "PROMO TERBATAS - CEPAT HABIS",
        heading: "Diskon Bundle Hanya Sampai Countdown Habis",
        subheading:
          "Paket hemat ini biasanya habis lebih cepat di jam makan siang. Kunci harga promo sebelum waktunya selesai.",
      },
      b: {
        pill: "BUNDLE FAVORIT PELANGGAN",
        heading: "Pilih Bundle Premium untuk Hemat Lebih Banyak",
        subheading:
          "Rasa autentik tetap premium, harga jadi lebih efisien untuk kebutuhan kantor dan keluarga setiap minggu.",
      },
    };

    promoPill.textContent = variants[activeVariant].pill;
    promoHeading.textContent = variants[activeVariant].heading;
    promoSubheading.textContent = variants[activeVariant].subheading;
  }

  // Countdown promo bundle (48 jam, disimpan di localStorage)
  const countdownElements = {
    days: document.getElementById("promo-days"),
    hours: document.getElementById("promo-hours"),
    minutes: document.getElementById("promo-minutes"),
    seconds: document.getElementById("promo-seconds"),
    caption: document.getElementById("promo-caption"),
  };

  const hasCountdownTargets = Object.values(countdownElements).every(Boolean);
  if (hasCountdownTargets) {
    const PROMO_KEY = "onamigiriPromoEnd";
    const now = Date.now();
    const savedEnd = Number(localStorage.getItem(PROMO_KEY));
    const isSavedValid = Number.isFinite(savedEnd) && savedEnd > now;
    const promoEnd = isSavedValid ? savedEnd : now + 48 * 60 * 60 * 1000;

    if (!isSavedValid) {
      localStorage.setItem(PROMO_KEY, String(promoEnd));
    }

    const formatUnit = (value) => String(value).padStart(2, "0");
    const tick = () => {
      const diff = promoEnd - Date.now();
      if (diff <= 0) {
        countdownElements.days.textContent = "00";
        countdownElements.hours.textContent = "00";
        countdownElements.minutes.textContent = "00";
        countdownElements.seconds.textContent = "00";
        countdownElements.caption.textContent =
          "Promo berakhir. Hubungi kami untuk promo terbaru.";
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      countdownElements.days.textContent = formatUnit(days);
      countdownElements.hours.textContent = formatUnit(hours);
      countdownElements.minutes.textContent = formatUnit(minutes);
      countdownElements.seconds.textContent = formatUnit(seconds);
      return true;
    };

    const isActive = tick();
    if (isActive) {
      const intervalId = setInterval(() => {
        const shouldContinue = tick();
        if (!shouldContinue) {
          clearInterval(intervalId);
        }
      }, 1000);
    }
  }

  // Sistem Animasi Kustom (Intersection Observer)
  const observerOptions = { threshold: 0.1 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    ".fade-in, .slide-in, .card-reveal, .fade-up",
  );
  animatedElements.forEach((el) => observer.observe(el));
});
