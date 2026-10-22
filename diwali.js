/* ===== DIWALI + KALI PUJA FESTIVE THEME =====
   Active automatically 5 Nov 2026 00:00 – 11 Nov 2026 23:59 (IST). Outside those dates the site looks normal.
   Preview anytime:  yoursite.com/?diwali=1   ·   Force off:  ?diwali=0
   Maa Kali image: upload to assets/diwali/kali.webp — shows as a faded background behind the hero text. */
(function () {
  const START = Date.UTC(2026, 10, 4, 18, 30); // 5 Nov 2026 00:00 IST
  const END = Date.UTC(2026, 10, 11, 18, 30);  // 12 Nov 2026 00:00 IST
  const KALI = "assets/diwali/kali.webp";

  const q = location.search;
  const now = Date.now();
  const on = /[?&]diwali=1/.test(q) || (!/[?&]diwali=0/.test(q) && now >= START && now < END);
  if (!on) return;

  document.documentElement.classList.add("diwali");
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Tiro+Bangla&display=swap";
  document.head.appendChild(font);

  const COLORS = ["#FFC94A", "#FF7A3D", "#FF4D6D", "#FFE9A8", "#7FE0D2"];
  function burst(top, left, size, delay, color) {
    let s = "";
    for (let i = 0; i < 14; i++) s += `<i style="--a:${i * (360 / 14)}deg"></i>`;
    return `<span class="dw-burst" aria-hidden="true" style="top:${top};left:${left};--s:${size}px;--c:${color};animation-delay:${delay}s">${s}</span>`;
  }
  const diya = `<svg viewBox="0 0 40 40" aria-hidden="true"><path class="dw-flame" d="M20 4c4 6 5 10 0 15c-5-5-4-9 0-15z" fill="#FFB020"/><path d="M20 9c2 4 2 6 0 9c-2-3-2-5 0-9z" fill="#FFF3C4"/><path d="M4 22h32c-2 9-9 13-16 13S6 31 4 22z" fill="#C2410C"/><path d="M8 24h24" stroke="#FFC94A" stroke-width="1.6" stroke-dasharray="2 3"/></svg>`;

  function decorate() {
    const header = document.querySelector(".navbar");
    if (header) header.insertAdjacentHTML("beforebegin",
      `<div class="dw-ribbon"><span class="dw-diya">${diya}</span><span lang="bn">শুভ দীপাবলি</span><span>Happy Diwali &amp; Kali Puja — light up the night with something sweet</span><span class="dw-diya">${diya}</span></div>`);

    const heroCol = document.querySelector(".hero-grid > div:first-child");
    if (heroCol) heroCol.insertAdjacentHTML("afterbegin",
      `<div class="dw-greet hero-anim"><span lang="bn">শুভ দীপাবলি</span><small><span class="dw-diya">${diya}</span> Diwali · Kali Puja 2026</small></div>`);

    const hero = document.querySelector(".hero");
    if (hero) {
      const live = /creamiespoon\.com$/.test(location.hostname);
      const kali = new Image();
      kali.onload = () => hero.insertAdjacentHTML("afterbegin",
        `<div class="dw-kali-bg" aria-hidden="true" style="background-image:url('${KALI}')"></div>`);
      kali.onerror = () => { if (!live) hero.insertAdjacentHTML("afterbegin",
        `<div class="dw-kali-bg dw-kali-empty" aria-hidden="true"><span>Maa Kali background<br><b>${KALI}</b></span></div>`); };
      kali.src = KALI;

      const spots = [["10%", "6%", 120, 0], ["6%", "88%", 150, 1.1], ["38%", "52%", 90, 2.3], ["58%", "94%", 110, .6], ["82%", "14%", 100, 1.7], ["86%", "70%", 130, 2.9]];
      hero.insertAdjacentHTML("beforeend", `<div class="dw-sky" aria-hidden="true">${spots.map(([t, l, s, d], i) => burst(t, l, s, d, COLORS[i % COLORS.length])).join("")}</div>`);
    }

    const ticker = document.querySelector(".ticker");
    if (ticker) ticker.insertAdjacentHTML("afterbegin", `<div class="dw-lights" aria-hidden="true"></div>`);

    const fb = document.querySelector(".footer-bottom");
    if (fb) fb.insertAdjacentHTML("afterbegin", `<p class="dw-foot-greet" lang="bn">শুভ দীপাবলি — from all of us at Creamie Spoon</p>`);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", decorate);
  else decorate();
})();
