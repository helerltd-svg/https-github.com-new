// Projects gallery, one group per site. Each photo is [file, caption].
// Every photo has two files in the site's folder: <file>.webp (up to 1600px, shown
// when enlarged) and <file>-s.webp (up to 720px, shown in the gallery).
// "role" is the line under the project's name; "text" is an optional description;
// "facts" are the project's details, each [label, value].
// A project with an empty "photos" list shows its text only.
const ROLE = "ניהול הביצוע מטעם הקבלן: יוני הלר";
const BOTON = ["קבלן", 'א. בוטון עבודות עפר, כבישים ופיתוח בע"מ'];
const BARAZANI = ["קבלן", 'י.ד ברזאני בע"מ'];
const HOUSING = ["מימון", "משרד הבינוי והשיכון"];
const LAND = ["מימון", "רשות מקרקעי ישראל"];
const sites = [
  { name: 'גני קק"ל, גני מודיעין', folder: "images/ganei-modiin/",
    role: 'ניהול הביצוע: יוני הלר',
    text: 'פרויקט בהיקף של כ-2.1 מיליון ₪ (ללא מע"מ). ניהול קבלני משנה וספקים, והתנהלות מול המזמין והפיקוח.',
    facts: [["קבלן", 'טלרן חברה לעבודות עפר וחיצוב בע"מ'], ["ניהול ומימון", 'קק"ל']],
    photos: [] },
  { name: "מבוא מודיעים", folder: "images/mevo-modiim/", role: ROLE,
    facts: [BOTON, ["יזם", "החברה הכלכלית חבל מודיעין"], ["חברה מנהלת", 'משכ"ל'], LAND],
    photos: [
      ["mevo-modiim-2", "מתחם מגודר עם משטח בטון ושער"],
      ["mevo-modiim-6", "מהשטח, בזמן עבודות אספלט"]
    ] },
  { name: "מבשרת ציון", folder: "images/mevaseret-zion/", role: ROLE,
    text: "שני פרויקטים.",
    facts: [BOTON, ["חברות מנהלות", "ערים, עמק איילון"], LAND],
    photos: [
      ["mevaseret-zion-7", "סלילת אספלט בעבודת לילה"],
      ["mevaseret-zion-3", "מגרש ספורט, שבילים ומדרגות"],
      ["mevaseret-zion-5", "מפזרת אספלט בעבודה"],
      ["mevaseret-zion-1", "חפירה סביב שוחת ביקורת"],
      ["mevaseret-zion-4", "שביל, גידור ותאורה"],
      ["mevaseret-zion-2", "מדרכה מרוצפת וגדרות"]
    ] },
  { name: "אפרת", folder: "images/efrat/", role: ROLE,
    facts: [BOTON, ["חברה מנהלת", "גדיש"], HOUSING],
    photos: [
      ["efrat-3", "רחוב מרוצף באבן משתלבת"],
      ["efrat-4", "קיר אבן, שתילה וגינון"]
    ] },
  { name: "אופקים", folder: "images/ofakim/",
    role: ROLE,
    facts: [BARAZANI, ["חברה מנהלת", "CPM"], HOUSING],
    photos: [
      ["ofakim-4", "טיילת מרוצפת עם ספסלים והצללה"],
      ["ofakim-3", "שביל ריצוף לאורך השטח הציבורי"],
      ["ofakim-2", "פינת ישיבה ליד גן המשחקים"]
    ] },
  { name: "בית שמש", folder: "images/beit-shemesh/", role: ROLE,
    text: "מספר פרויקטים בעיר.",
    facts: [BOTON, ["חברות מנהלות", "CPM, עמק איילון"], HOUSING],
    photos: [
      ["beit-shemesh-20", "גן משחקים עם מתקנים והצללה"],
      ["beit-shemesh-8", "רחבה מרוצפת, מדרגות וקירות אבן"],
      ["beit-shemesh-33", "שביל אופניים ומדרכה"],
      ["beit-shemesh-29", "פארק, שבילים וגשר"],
      ["beit-shemesh-3", "צוות בשטח בעבודות עפר"],
      ["beit-shemesh-18", "עבודות פינוי עם מחפר"],
      ["beit-shemesh-6", "יציקת בטון באתר"]
    ] },
  { name: "ירושלים", folder: "images/jerusalem/", role: ROLE,
    text: "פרויקט רמפת הזיתים ופרויקט פיתוח ברמת שלמה.",
    facts: [BARAZANI, ["מזמין", "חברת מוריה"]],
    photos: [] },
  { name: "עוטף עזה", folder: "images/otef-aza/",
    role: "ניהול הפרויקט: יוני הלר",
    text: "עבודות שיקום בעוטף עזה.",
    facts: [["מזמין", "החטיבה להתיישבות"], ["שנים", "2017–2019"]],
    photos: [] }
];

const gallery = document.getElementById("gallery");
sites.forEach(site => {
  const block = document.createElement("section");
  block.className = "site";
  const title = document.createElement("h3");
  title.className = "site-name";
  title.textContent = site.name;
  const grid = document.createElement("div");
  grid.className = "grid grid-" + site.photos.length;
  site.photos.forEach(([file, caption], i) => {
    const fig = document.createElement("figure");
    fig.className = "project";
    const open = document.createElement("button");
    open.type = "button";
    open.setAttribute("aria-label", "הגדלת תמונה: " + caption);
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = caption + ", " + site.name;
    img.src = site.folder + file + "-s.webp";
    open.appendChild(img);
    open.addEventListener("click", () => openLightbox(site, i));
    const cap = document.createElement("figcaption");
    cap.textContent = caption;
    fig.append(open, cap);
    grid.appendChild(fig);
  });
  block.append(title);
  [["site-role", site.role], ["site-text", site.text]].forEach(([cls, text]) => {
    if (!text) return;
    const p = document.createElement("p");
    p.className = cls;
    p.textContent = text;
    block.append(p);
  });
  if (site.facts) {
    const dl = document.createElement("dl");
    dl.className = "site-facts";
    site.facts.forEach(([label, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      dl.append(row);
    });
    block.append(dl);
  }
  if (site.photos.length) block.append(grid);
  gallery.appendChild(block);
});

// Lightbox: click a thumbnail to view it large, with next/previous.
const lb = document.createElement("dialog");
lb.className = "lightbox";
lb.innerHTML = '<img alt=""><button class="lb-close" aria-label="סגירה">×</button><button class="lb-nav lb-prev" aria-label="הקודמת">›</button><button class="lb-nav lb-next" aria-label="הבאה">‹</button>';
document.body.appendChild(lb);
const lbImg = lb.querySelector("img");
let lbSite = null, lbIdx = 0;
function lbShow() {
  const [file, caption] = lbSite.photos[lbIdx];
  lbImg.src = lbSite.folder + file + ".webp";
  lbImg.alt = caption + ", " + lbSite.name;
}
function openLightbox(site, i) { lbSite = site; lbIdx = i; lbShow(); lb.showModal(); }
function lbStep(d) { lbIdx = (lbIdx + d + lbSite.photos.length) % lbSite.photos.length; lbShow(); }
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.querySelector(".lb-prev").addEventListener("click", () => lbStep(-1));
lb.querySelector(".lb-next").addEventListener("click", () => lbStep(1));
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") lbStep(-1);
  if (e.key === "ArrowLeft") lbStep(1);
});

// Callback request: builds a WhatsApp message to the company with the visitor's details.
const WA_NUMBER = "972522838762";
const cbName = document.getElementById("cbName");
const cbPhone = document.getElementById("cbPhone");
const cbTime = document.getElementById("cbTime");
const cbError = document.getElementById("cbError");
const cbSend = document.getElementById("cbSend");

function cbMessage() {
  return "שלום, אשמח שתחזרו אליי.\nשם: " + cbName.value.trim() +
    "\nטלפון: " + cbPhone.value.trim() +
    "\nשעה נוחה: " + cbTime.value;
}
function cbUpdate() {
  cbSend.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(cbMessage());
}
[cbName, cbPhone, cbTime].forEach(f => f.addEventListener("input", cbUpdate));
cbUpdate();

cbSend.addEventListener("click", e => {
  const digits = cbPhone.value.replace(/\D/g, "");
  let msg = "";
  if (!cbName.value.trim()) msg = "נא למלא שם.";
  else if (digits.length < 9) msg = "נא למלא מספר טלפון תקין.";
  if (msg) {
    e.preventDefault();
    cbError.textContent = msg;
    cbError.hidden = false;
    (msg === "נא למלא שם." ? cbName : cbPhone).focus();
  } else {
    cbError.hidden = true;
  }
});

// Mobile menu
const btn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  })
);
