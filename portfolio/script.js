// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => links.classList.toggle("show"));
links.addEventListener("click", () => links.classList.remove("show"));

// Contact form: opens the visitor's email app with the message filled in
document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target.elements;
  const subject = encodeURIComponent("Portfolio message from " + f.name.value);
  const body = encodeURIComponent(f.message.value + "\n\nReply to: " + f.email.value);
  location.href = `mailto:deepakpatidarwork@gmail.com?subject=${subject}&body=${body}`;
});

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const reduceMotion = still;


const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll(".section-title,.portfolio-card,.skill-card,.education-box,.about-img,.about-text,.contact-info,.contact-form").forEach((el,i) => { el.classList.add("r"); el.style.transitionDelay = (i % 3) * .1 + "s"; io.observe(el); });

const h = document.querySelector(".hero-text h2");
const words = ["Business Analytics", "Data Visualization", "Power BI Dashboards"];
if (!still) { let w = 0, n = 0, d = 1;
  (function type() { n += d; h.textContent = words[w].slice(0, n);
    let t = d > 0 ? 100 : 45;
    if (n === words[w].length) { d = -1; t = 1400; } else if (n === 0) { d = 1; w = (w + 1) % words.length; }
    setTimeout(type, t); })(); }
const c = document.body.appendChild(document.createElement("canvas")), g = c.getContext("2d");
let mx = -999, my = -999;
const size = () => { c.width = innerWidth; c.height = innerHeight; }; size(); addEventListener("resize", size);
addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
const P = Array.from({length: 70}, () => ({x: Math.random()*innerWidth, y: Math.random()*innerHeight, a: Math.random()-.5, b: Math.random()-.5}));
(function draw() { g.clearRect(0,0,c.width,c.height); g.fillStyle = "#38bdf8";
  P.forEach((p,i) => { p.x = (p.x+p.a+c.width)%c.width; p.y = (p.y+p.b+c.height)%c.height; g.fillRect(p.x,p.y,2,2);
    P.slice(i+1).concat({x:mx,y:my}).forEach(q => { const d = Math.hypot(p.x-q.x,p.y-q.y); if (d < 130) { g.strokeStyle = `rgba(56,189,248,${1-d/130})`; g.beginPath(); g.moveTo(p.x,p.y); g.lineTo(q.x,q.y); g.stroke(); } }); });
  if (!still) requestAnimationFrame(draw); })();
// Smooth cursor (mouse only)
if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.append(dot, ring);

  let x = 0, y = 0, rx = 0, ry = 0;
  document.addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    dot.style.opacity = ring.style.opacity = 1;
  });
  document.documentElement.addEventListener("mouseleave", () => {
    dot.style.opacity = ring.style.opacity = 0;
  });

  (function follow() {
    rx += (x - rx) * 0.15;
    ry += (y - ry) * 0.15;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(follow);
  })();

  document.querySelectorAll("a, button, input, textarea, .skill-card, .portfolio-card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("big"));
    el.addEventListener("mouseleave", () => ring.classList.remove("big"));
  });
}
