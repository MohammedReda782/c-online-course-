// 🎯 إعداد خلفية الـ Binary Rain
const canvas = document.getElementById("binaryCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);
const drops = Array(columns).fill(0);
const binaryChars = ["0", "1"];

function draw() {
  ctx.fillStyle = "rgba(30, 30, 47, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.font = fontSize + "px hack";

  for (let i = 0; i < drops.length; i++) {
    const text = binaryChars[Math.floor(Math.random() * binaryChars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(draw, 50);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// 🎯 تفعيل زر الـ Scroll للانتقال لمنطقة معينة
document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.getElementById("scroll-btn");
  const targetSection = document.getElementById("course-section");

  if (scrollBtn && targetSection) {
    scrollBtn.addEventListener("click", () => {
      const offset = 100;
      const sectionTop = targetSection.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: sectionTop - offset,
        behavior: "smooth"
      });
    });
  }

  const elements = document.querySelectorAll(
    '.contenttxt, .description, .hero, .sub-heading, .course-list li, .contentimg, .qualimg, .qualtxt li, .certxt, .cerimg, .Ourcertificate');


  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => {
    el.style.animationPlayState = 'paused';
    el.style.opacity = '0';
    observer.observe(el);
  });
});

// 🎯 إظهار قسم الكورس عند الوصول إليه
document.addEventListener("DOMContentLoaded", () => {
  const courseSection = document.querySelector('.coursecontent');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        courseSection.classList.add('show');
        observer.unobserve(courseSection);
      }
    });
  }, { threshold: 0.2 });

  if (courseSection) {
    observer.observe(courseSection);
  }
});

// 🎯 تفعيل زر الـ Scroll للانتقال لقسم مؤهلات المدرس
document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.querySelector(".btn-5");
  const targetSection = document.querySelector(".Qualifications");

  if (scrollBtn && targetSection) {
    scrollBtn.addEventListener("click", (e) => {
      e.preventDefault(); // يمنع أي سلوك افتراضي

      // نحسب المسافة المطلوبة
      const offset = 80; // عشان الهيدر الثابت
      const sectionTop = targetSection.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: sectionTop - offset,
        behavior: "smooth" // ✅ scroll ناعم
      });
    });
  }
});

// 🎯 تفعيل زر الـ Home للعودة لأعلى الصفحة
document.addEventListener("DOMContentLoaded", () => {
  const homeBtn = document.getElementById("home-btn");

  if (homeBtn) {
    homeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth" // 🔹 سكرول ناعم لأعلى الصفحة
      });
    });
  }
});

