// 🎬 تأثير الخلفية (نفس تأثير Main.js)
const canvas = document.getElementById("binaryCanvas");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const chars = "01";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function draw() {
  ctx.fillStyle = "rgba(0, 0, 20, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00ffcc";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const text = chars.charAt(Math.floor(Math.random() * chars.length));
    ctx.fillText(text, i * fontSize, y * fontSize);

    if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  });
}
setInterval(draw, 40);

// 🧾 التحكم في الفورم
document.getElementById("enroll-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // إظهار رسالة النجاح
  document.getElementById("success-message").style.display = "block";

  // إعادة تعيين الحقول
  this.reset();
});
