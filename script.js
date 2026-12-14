// Always open the page at the top (hero section)
if ("scrollRestoration" in history) history.scrollRestoration = "manual"; // don't return to the old position
if (location.hash) history.replaceState(null, "", location.pathname + location.search); // drop #languages etc.
const goTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
goTop();
window.addEventListener("load", goTop);

// Code samples shown in the typing windows: [css class, text]
const cs=[["k","public class "],["t","Invoice"],["","\n{\n  "],["k","public void "],["","Save()\n  {\n    "],["c","// SQL Server + WinForms"],["","\n    db."],["t","Insert"],["","("],["s","\"invoice\""],["","); \n  }\n}"]];
const php=[["c","<?php"],["","\n"],["k","$db "],["","= "],["k","new "],["t","PDO"],["","("],["s","\"mysql:host=localhost\""],["","); \n"],["k","$rows "],["","= $db->"],["t","query"],["","("],["s","\"SELECT * FROM projects\""],["","); \n"],["k","echo "],["","json_encode($rows);"]];
const cpp=[["k","int "],["t","binarySearch"],["","(int a[], int n, int x) {\n  "],["k","int "],["","lo = 0, hi = n - 1;\n  "],["k","while "],["","(lo <= hi) {\n    "],["k","int "],["","mid = (lo + hi) / 2;\n    "],["k","if "],["","(a[mid] == x) "],["k","return "],["","mid;\n    "],["k","if "],["","(a[mid] < x) lo = mid + 1;\n    "],["k","else "],["","hi = mid - 1;\n  }\n  "],["k","return "],["","-1; "],["c","// not found"],["","\n}"]];

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Draw the first n characters of the code with its colors
function draw(pre, parts, n) {
  let left = n, out = "";
  for (const [cls, text] of parts) {
    if (left <= 0) break;
    const piece = text.slice(0, left);
    left -= piece.length;
    out += '<span class="' + cls + '">' + esc(piece) + "</span>";
  }
  pre.innerHTML = out + '<span class="cur"></span>';
}

// Type the code one character at a time
function typeCode(pre, parts, delay) {
  const total = parts.reduce((n, p) => n + p[1].length, 0);
  if (reduceMotion) return draw(pre, parts, total);
  let n = 0;
  function tick() {
    draw(pre, parts, n);
    if (n < total) { n++; setTimeout(tick, 28); }
  }
  setTimeout(tick, delay);
}

const samples = { cs, php, cpp };

document.querySelectorAll("pre[data-type]").forEach((pre) => {
  const parts = samples[pre.dataset.type];
  const delay = Number(pre.dataset.delay) || 0;
  if (pre.hasAttribute("data-lazy")) {
    // start typing only when the window is on screen
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { watch.disconnect(); typeCode(pre, parts, delay); }
    }, { threshold: 0.3 });
    watch.observe(pre);
  } else {
    typeCode(pre, parts, delay);
  }
});

// Fade sections in when they scroll into view
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  reveals.forEach((el) => seen.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// "What I can build" list: open one item at a time
const items = document.querySelectorAll(".can button");
items.forEach((btn) => {
  btn.addEventListener("click", () => {
    items.forEach((b) => {
      const open = b === btn;
      b.classList.toggle("open", open);
      b.setAttribute("aria-expanded", String(open));
    });
  });
});

// Hamburger menu (mobile)
const burger = document.querySelector(".burger");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest("nav")) setMenu(false); });
matchMedia("(min-width:821px)").addEventListener("change", () => setMenu(false));
