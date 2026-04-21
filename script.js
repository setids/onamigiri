document.addEventListener("DOMContentLoaded", () => {
  // Inisialisasi AOS
  AOS.init({
    duration: 1000, // Durasi animasi (1 detik)
    once: true, // Animasi hanya jalan sekali saat di-scroll
    offset: 120, // Jarak pemicu animasi dari layar
  });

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
