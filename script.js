// CHEC website script.
// The menu and footer live here so you only edit them in one place.

const PAGES = [
  { href: "index.html", label: "Home" },
  { href: "events.html", label: "Events" },
  { href: "gallery.html", label: "Gallery" },
  { href: "team.html", label: "Team & Partners" },
  { href: "donate.html", label: "Donate Parts" },
  { href: "join.html", label: "Join", cta: true },
];

const EMAILS = [
  "latinacademychec@gmail.com",
  "jbinkowski@bostonk12.org",
  "fwilliams11@bostonk12.org",
];

function buildNav() {
  const here = location.pathname.split("/").pop() || "index.html";
  const links = PAGES.map(p => {
    const cls = [p.href === here ? "active" : "", p.cta ? "nav-cta" : ""].join(" ").trim();
    return `<li><a href="${p.href}" class="${cls}">${p.label}</a></li>`;
  }).join("");
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  nav.innerHTML = `
    <nav class="nav">
      <div class="container nav-inner">
        <a class="brand" href="index.html"><img src="logo.png" alt="CHEC logo">CHEC</a>
        <button class="menu-btn" aria-label="Open menu">☰</button>
        <ul class="nav-links">${links}</ul>
      </div>
    </nav>`;
  const btn = nav.querySelector(".menu-btn");
  const list = nav.querySelector(".nav-links");
  btn.addEventListener("click", () => list.classList.toggle("open"));
}

function buildFooter() {
  const foot = document.getElementById("site-footer");
  if (!foot) return;
  const pageLinks = PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("");
  const emailLinks = EMAILS.map(e => `<li><a href="mailto:${e}">${e}</a></li>`).join("");
  foot.innerHTML = `
    <footer>
      <div class="container">
        <div class="footer-inner">
          <div>
            <a class="brand" href="index.html"><img src="logo.png" alt="CHEC logo">CHEC</a>
            <p style="margin-top:12px;max-width:300px;">Computer Hardware Engineering Club at Boston Latin Academy.</p>
          </div>
          <div><strong style="color:#fff">Pages</strong><ul>${pageLinks}</ul></div>
          <div><strong style="color:#fff">Contact</strong><ul>${emailLinks}</ul></div>
        </div>
        <div class="footer-bottom">© ${new Date().getFullYear()} CHEC · Boston Latin Academy</div>
      </div>
    </footer>`;
}

// Gallery lightbox (only runs on the gallery page)
function setupLightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  const img = box.querySelector("img");
  const cap = box.querySelector("p");
  document.querySelectorAll(".gallery figure img").forEach(el => {
    el.parentElement.addEventListener("click", () => {
      img.src = el.src;
      img.alt = el.alt;
      cap.textContent = el.alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", e => {
    if (e.target === box || e.target.tagName === "BUTTON") box.classList.remove("open");
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
}

buildNav();
buildFooter();
setupLightbox();
