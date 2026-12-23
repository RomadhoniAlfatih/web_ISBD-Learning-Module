const PAGES = [
  ["index.html", "Beranda"],
  ["materi.html", "Materi"],
  ["tentang-isbd.html", "Tentang ISBD"],
  ["tentang-website.html", "Tentang Website"],
];

const $ = (selector, root = document) => root.querySelector(selector);

const esc = (value) =>
  String(value).replace(/[&<>"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  })[character]);

const wordCount = (material) =>
  [
    material.title,
    material.desc,
    material.intro,
    ...material.sections.flatMap((section) => [
      section.h,
      section.p,
      section.p2,
      section.ex,
      ...(section.items || []),
    ]),
    ...material.kesimpulan,
    ...material.refs,
  ]
    .filter(Boolean)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

const readingTime = (material) => Math.max(1, Math.ceil(wordCount(material) / 200));

const meetingStart = (material) => {
  const number = String(material.pertemuan).match(/\d+/);
  return number ? Number(number[0]) : 0;
};

const MATERIAL_ART = {
  "pengantar-isbd": "foto-desa-pampang.jpg",
  "makhluk-budaya": "foto-lamin-lempunah.jpg",
  peradaban: "foto-samarinda.png",
  "individu-sosial": "foto-sangkima-kutai.jpg",
  "keragaman-kesetaraan": "foto-maratua.jpg",
  "nilai-moral-hukum": "foto-labuan-cermin.jpg",
  "sains-teknologi-seni": "foto-orangutan-kutai.jpg",
  "manusia-lingkungan": "foto-sungai-mahakam.jpg",
};

const materialArtwork = (material) =>
  `assets/images/${MATERIAL_ART[material.id] || "foto-lamin-lempunah.jpg"}`;

function layout() {
  const currentPage = document.body.dataset.page;
  const links = PAGES.map(([href, label]) => {
    const active =
      href === currentPage ||
      (currentPage === "detail-materi.html" && href === "materi.html");

    return `<a href="${href}" class="${active ? "active" : ""}">${label}</a>`;
  }).join("");

  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header class="site-header">
      <div class="wrap">
        <a class="logo" href="index.html">
          <i data-lucide="book-open"></i>
          ISBD Learning Space
        </a>
        <button
          class="menu-btn"
          id="menuBtn"
          type="button"
          aria-label="Buka menu"
          aria-expanded="false"
        >
          <i data-lucide="menu"></i>
        </button>
        <nav class="nav" id="nav">${links}</nav>
      </div>
    </header>`,
  );

  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="site-footer">
      <div class="wrap">
        <div>
          <a class="logo" href="index.html">ISBD Learning Space</a>
          <p>Proyek akademik mahasiswa, Mata Kuliah Ilmu Sosial Budaya Dasar.</p>
        </div>
        <nav class="footer-nav" aria-label="Tautan footer">
          ${links}
          <a href="kredit-foto.html">Kredit Foto</a>
        </nav>
      </div>
    </footer>
    <button id="toTop" type="button" aria-label="Kembali ke atas">
      <i data-lucide="arrow-up"></i>
    </button>`,
  );

  const nav = $("#nav");
  const menuButton = $("#menuBtn");

  menuButton.onclick = () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  };

  const toTopButton = $("#toTop");
  toTopButton.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

  addEventListener("scroll", () =>
    toTopButton.classList.toggle("show", scrollY > 400),
  );
}

const card = (material) => `
  <article class="card">
    <img class="card-art" src="${materialArtwork(material)}" alt="" loading="lazy" />
    <span class="meta">Pertemuan ${esc(material.pertemuan)}</span>
    <h3>${esc(material.title)}</h3>
    <p>${esc(material.desc)}</p>
    ${
      material.status === "tersedia"
        ? `<p class="card-info">
            ${material.sections.length} sub-bab
            <span aria-hidden="true">·</span>
            ±${readingTime(material)} menit baca
          </p>
          <a
            class="btn card-cta"
            href="detail-materi.html?id=${encodeURIComponent(material.id)}"
          >
            Baca Materi <span aria-hidden="true">→</span>
          </a>`
        : '<span class="badge soon">Segera hadir</span>'
    }
  </article>
`;

function home() {
  $("#featured").innerHTML = MATERIALS.filter(
    (material) => material.status === "tersedia",
  )
    .slice()
    .sort((first, second) => meetingStart(first) - meetingStart(second))
    .slice(0, 3)
    .map(card)
    .join("");
}

function list() {
  let filter = "Semua";
  let query = "";
  const listElement = $("#list");

  const draw = () => {
    const results = MATERIALS.filter((material) => {
      const matchesFilter =
        filter === "Semua" || material.kategori === filter;
      const searchableText = [
        material.title,
        material.desc,
        material.pertemuan,
      ]
        .join(" ")
        .toLowerCase();

      return matchesFilter && searchableText.includes(query);
    })
      .slice()
      .sort((first, second) => meetingStart(first) - meetingStart(second));

    if (!results.length) {
      listElement.innerHTML =
        '<p class="empty">Tidak ada materi yang cocok. Coba kata kunci lain atau pilih “Semua”.</p>';
      return;
    }

    const content = [];
    let previousGroup = "";

    results.forEach((material) => {
      const nextGroup =
        material.kategori === "Sebelum UTS" ? "UTS" : "UAS";

      if (filter === "Semua" && nextGroup !== previousGroup) {
        const icon =
          nextGroup === "UTS" ? "clipboard-check" : "graduation-cap";
        const range = nextGroup === "UTS" ? "1–8" : "8–15";
        const label =
          nextGroup === "UTS"
            ? "Ujian Tengah Semester"
            : "Ujian Akhir Semester";

        content.push(`
          <article class="exam-divider">
            <i data-lucide="${icon}"></i>
            <div>
              <strong>Materi ${nextGroup} · Pertemuan ${range}</strong>
              <span>${label}</span>
            </div>
          </article>
        `);
      }

      content.push(card(material));
      previousGroup = nextGroup;
    });

    listElement.innerHTML = content.join("");

    if (window.lucide) {
      lucide.createIcons();
    }
  };

  $("#q").oninput = (event) => {
    query = event.target.value.trim().toLowerCase();
    draw();
  };

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.onclick = () => {
      document
        .querySelectorAll(".chip")
        .forEach((item) => item.classList.remove("on"));
      chip.classList.add("on");
      filter = chip.dataset.f;
      draw();
    };
  });

  draw();
}

function detail() {
  const id = new URLSearchParams(location.search).get("id");
  const material = MATERIALS.find((item) => item.id === id);
  const root = $("#detail");

  if (!material || material.status !== "tersedia") {
    root.innerHTML = `
      <div class="wrap narrow article">
        <h1>Materi tidak ditemukan</h1>
        <p>Materi ini belum tersedia atau tautannya salah.</p>
        <a class="btn" href="materi.html">Lihat daftar materi</a>
      </div>
    `;
    return;
  }

  document.title = `${material.title} | ISBD Learning Space`;

  const availableMaterials = MATERIALS.filter(
    (item) => item.status === "tersedia",
  )
    .slice()
    .sort((first, second) => meetingStart(first) - meetingStart(second));
  const currentIndex = availableMaterials.indexOf(material);
  const previous = availableMaterials[currentIndex - 1];
  const next = availableMaterials[currentIndex + 1];

  const sectionMarkup = (section) => `
    <h2>${esc(section.h)}</h2>
    ${section.p ? `<p>${esc(section.p)}</p>` : ""}
    ${section.p2 ? `<p>${esc(section.p2)}</p>` : ""}
    ${
      section.items
        ? `<ul>${section.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`
        : ""
    }
    ${
      section.ex
        ? `<div class="example"><b>Contoh penerapan:</b> ${esc(section.ex)}</div>`
        : ""
    }
  `;

  root.innerHTML = `
    <div class="wrap narrow">
      <nav class="crumbs">
        <a href="index.html">Beranda</a> /
        <a href="materi.html">Materi</a> /
        ${esc(material.title)}
      </nav>
      <img
        class="detail-art"
        src="${materialArtwork(material)}"
        alt="Foto yang relevan dengan materi ${esc(material.title)}"
        fetchpriority="high"
      />
      <div class="article-actions">
        <button class="btn" id="printArticle" type="button">
          <i data-lucide="printer"></i>
          Cetak / Simpan PDF
        </button>
      </div>
      <article class="article">
        <span class="meta">
          Pertemuan ${esc(material.pertemuan)} · ${esc(material.kategori)}
        </span>
        <h1>${esc(material.title)}</h1>
        <p>${esc(material.intro)}</p>
        <div class="notice">
          Ringkasan ini disusun dari slide kuliah dosen. Rujuk slide asli untuk
          versi lengkap.
        </div>
        ${material.sections.map(sectionMarkup).join("")}
        <h2>Poin penting</h2>
        <ul>
          ${material.kesimpulan.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
        <h2>Referensi</h2>
        <ul class="refs">
          ${material.refs.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
        <nav class="pager" aria-label="Navigasi materi">
          ${
            previous
              ? `<a class="pager-card" href="detail-materi.html?id=${encodeURIComponent(previous.id)}">
                  <span class="pager-label">← Sebelumnya</span>
                  <strong>${esc(previous.title)}</strong>
                </a>`
              : '<span class="pager-spacer"></span>'
          }
          ${
            next
              ? `<a class="pager-card nx" href="detail-materi.html?id=${encodeURIComponent(next.id)}">
                  <span class="pager-label">Selanjutnya →</span>
                  <strong>${esc(next.title)}</strong>
                </a>`
              : '<span class="pager-spacer"></span>'
          }
        </nav>
      </article>
    </div>
  `;

  const article = $(".article", root);
  const notice = $(".notice", article);
  const headings = Array.from(article.querySelectorAll("h2"));
  const tocItems = headings
    .map((heading, index) => {
      const headingId = `bab-${index + 1}`;
      heading.id = headingId;
      return `<li><a href="#${headingId}">${esc(heading.textContent)}</a></li>`;
    })
    .join("");

  notice.insertAdjacentHTML(
    "afterend",
    `<nav class="toc" aria-label="Daftar Isi Bab Ini">
      <strong>Daftar Isi Bab Ini</strong>
      <ol>${tocItems}</ol>
    </nav>`,
  );

  $("#printArticle", root).addEventListener("click", () => window.print());
}

document.addEventListener("DOMContentLoaded", () => {
  layout();

  const page = document.body.dataset.page;
  if (page === "index.html") home();
  if (page === "materi.html") list();
  if (page === "detail-materi.html") detail();

  if (window.lucide) {
    lucide.createIcons();
  }
});
