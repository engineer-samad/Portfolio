import "../components/nav.js";
import "../components/hero.js";
import "../components/about.js";
import "../components/education.js";
import "../components/skills.js";
import "../components/certifications.js";
import "../components/projects.js";
import "../components/contact.js";
import "../components/footer.js";

// The red line grows as you scroll down the page.
window.addEventListener("scroll", function () {
  var page = document.documentElement;
  var percent = page.scrollTop / (page.scrollHeight - page.clientHeight) * 100;
  document.getElementById("progress").style.width = percent + "%";
});
// Turn the menu link red for the section you are viewing
function highlightMenu() {
  const links = document.querySelectorAll(".links a");
  let current = links[0];

  links.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top <= 150) current = link;
  });

  // At the very bottom of the page, pick the last link
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    current = links[links.length - 1];
  }

  links.forEach((link) => link.classList.toggle("active", link === current));
}

window.addEventListener("scroll", highlightMenu);
highlightMenu();

// Pop-up animation for the project pictures and profile photo
const zoomBox = document.createElement("dialog");
zoomBox.className = "popup";
zoomBox.innerHTML = '<button type="button" aria-label="Close">&times;</button><img src="" alt="">';
document.body.appendChild(zoomBox);
zoomBox.addEventListener("click", () => zoomBox.close());

document.addEventListener("click", async (event) => {
  const small = event.target.closest(".shot img, img.photo, .photo img");
  if (!small) return;

  const bigImage = zoomBox.querySelector("img");
  bigImage.src = small.src;
  bigImage.alt = small.alt;
  await bigImage.decode();
  zoomBox.showModal();

  // Grow from the small picture to the centre of the screen
  const from = small.getBoundingClientRect();
  const to = zoomBox.getBoundingClientRect();
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  zoomBox.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`, opacity: 0.3 },
      { transform: "none", opacity: 1 }
    ],
    { duration: 450, easing: "ease-out" }
  );
});

// Fire embers that follow the cursor
if (window.matchMedia("(pointer: fine)").matches) {
  const canvas = document.createElement("canvas");
  canvas.className = "embers";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const colors = ["#ff3b3f", "#d9000d", "#ff8a3d"];
  let embers = [];

  const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  window.addEventListener("resize", resize);
  resize();

  document.addEventListener("mousemove", (event) => {
    embers.push({
      x: event.clientX,
      y: event.clientY,
      drift: (Math.random() - 0.5) * 2,
      rise: 0.8 + Math.random() * 1.5,
      size: 3 + Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    embers = embers.filter((ember) => ember.life > 0.03);
    embers.forEach((ember) => {
      ember.life -= 0.018;          // how fast it fades
      ember.x += ember.drift;
      ember.y -= ember.rise;        // embers float upwards
      ctx.globalAlpha = ember.life;
      ctx.fillStyle = ctx.shadowColor = ember.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, ember.size * ember.life, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
}