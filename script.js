const nameText = "VIJAYALAKSHMI";

const title = document.getElementById("title");

for(let i = 0; i < nameText.length; i++){

  const span = document.createElement("span");

  span.classList.add("letter");

  span.style.animationDelay = `${i * 0.1}s`;

  span.innerText = nameText[i];

  title.appendChild(span);
}
const roles = [
  "Frontend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Problem Solver"
];

let index = 0;

const role = document.getElementById("role");

setInterval(() => {
  index = (index + 1) % roles.length;

  role.style.opacity = 0;

  setTimeout(() => {
    role.innerText = roles[index];
    role.style.opacity = 1;
  }, 300);

}, 3000);
/* ============== TIMELINE LINE ANIMATION ============== */

const timelineSection = document.querySelector(".education-section");
const lineFill = document.querySelector(".timeline-line-fill");

window.addEventListener("scroll", () => {

    const sectionTop = timelineSection.offsetTop;
    const sectionHeight = timelineSection.offsetHeight;
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    const start = sectionTop;
    const end = sectionTop + sectionHeight - windowHeight;
    const progress = (scrollY - start) / (end - start);

    const finalProgress = Math.max(0, Math.min(progress, 1));

    lineFill.style.height = `${finalProgress * 100}%`;

});