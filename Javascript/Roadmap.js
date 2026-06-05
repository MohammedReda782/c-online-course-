document.addEventListener("DOMContentLoaded", () => {
  const roadmapItems = document.querySelectorAll(".roadmap > li");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // نضيف كلاس الأنيميشن بعد وقت بسيط عشان يظهر بالتتابع
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 200); // كل عنصر بعد اللي قبله بـ 0.2 ثانية

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  roadmapItems.forEach((item) => observer.observe(item));
});
