/* =================================================================
   SCRIPT.JS — logika render halaman.
   Kamu biasanya TIDAK perlu edit file ini. Edit teks di data.js saja.
   File ini cuma "membaca" DATA dan menaruhnya ke elemen HTML.
   ================================================================= */

function el(tag, className, html){
  const e = document.createElement(tag);
  if(className) e.className = className;
  if(html !== undefined) e.innerHTML = html;
  return e;
}

// ---------- ticker rev date ----------
document.getElementById("rev-date").textContent = DATA.hero.revDate;

// ---------- hero ----------
document.getElementById("hero-eyebrow").textContent = DATA.hero.eyebrow;
document.getElementById("hero-name").textContent = DATA.hero.name;
document.getElementById("hero-tagline").textContent = DATA.hero.tagline;

const heroMeta = document.getElementById("hero-meta");
DATA.hero.meta.forEach(m => {
  if(m.href){
    const a = el("a", null, m.label);
    a.href = m.href;
    if(m.href.startsWith("http")) a.target = "_blank";
    heroMeta.appendChild(a);
  } else {
    heroMeta.appendChild(el("span", null, m.label));
  }
});

// ---------- about ----------
const aboutBody = document.getElementById("about-body");
DATA.about.paragraphs.forEach(p => aboutBody.appendChild(el("p", null, p)));

const aboutTags = document.getElementById("about-tags");
DATA.about.tags.forEach(t => aboutTags.appendChild(el("span", "tag", t)));

// ---------- shared: render a "title block" entry (experience / projects) ----------
function renderEntry(item){
  const wrap = el("div", "entry");

  const head = el("div", "entry-head");
  const headLeft = el("div");
  headLeft.appendChild(el("p", "entry-title", item.title));
  headLeft.appendChild(el("p", "entry-org", item.org));
  head.appendChild(headLeft);
  head.appendChild(el("span", "entry-date", item.date));
  wrap.appendChild(head);

  const grid = el("div", "entry-grid");

  grid.appendChild(el("div", "field-label", "Scope"));
  grid.appendChild(el("div", "field", item.scope));

  grid.appendChild(el("div", "field-label", "Tools"));
  grid.appendChild(el("div", "field", item.tools));

  if(item.highlights && item.highlights.length){
    grid.appendChild(el("div", "field-label", "Notes"));
    const list = el("ul");
    item.highlights.forEach(h => list.appendChild(el("li", null, h)));
    const listField = el("div", "field");
    listField.appendChild(list);
    grid.appendChild(listField);
  }

  wrap.appendChild(grid);
  return wrap;
}

// ---------- experience ----------
const expList = document.getElementById("experience-list");
DATA.experience.forEach(item => expList.appendChild(renderEntry(item)));

// ---------- projects ----------
const projList = document.getElementById("projects-list");
DATA.projects.forEach(item => projList.appendChild(renderEntry(item)));

// ---------- achievements ----------
const achList = document.getElementById("achievements-list");
DATA.achievements.forEach(a => {
  const row = el("div", "ach");
  row.appendChild(el("span", "ach-year", a.year));
  const right = el("div");
  right.appendChild(el("p", "ach-title", a.title));
  right.appendChild(el("p", "ach-desc", a.desc));
  row.appendChild(right);
  achList.appendChild(row);
});

// ---------- skills ----------
const skillGrid = document.getElementById("skills-grid");
DATA.skills.forEach(cat => {
  const col = el("div");
  col.appendChild(el("p", "skill-cat-label", cat.category));
  const list = el("ul", "skill-items");
  cat.items.forEach(i => list.appendChild(el("li", null, i)));
  col.appendChild(list);
  skillGrid.appendChild(col);
});

// ---------- contact ----------
document.getElementById("contact-title").textContent = DATA.contact.title;
document.getElementById("contact-sub").textContent = DATA.contact.subtitle;
const contactLinks = document.getElementById("contact-links");
DATA.contact.links.forEach(l => {
  const a = el("a", null, l.label);
  a.href = l.href;
  if(l.href.startsWith("http")) a.target = "_blank";
  contactLinks.appendChild(a);
});

document.getElementById("foot-note").textContent = DATA.footNote;
