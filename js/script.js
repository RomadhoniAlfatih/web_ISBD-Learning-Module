const PAGES=[["index.html","Beranda"],["materi.html","Materi"],["tentang-isbd.html","Tentang ISBD"],["tentang-website.html","Tentang Website"]];
const $=(s,r=document)=>r.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wordCount=m=>[m.title,m.desc,m.intro,...m.sections.flatMap(s=>[s.h,s.p,s.p2,s.ex,...(s.items||[])]) ,...m.kesimpulan,...m.refs].filter(Boolean).join(" ").trim().split(/\s+/).filter(Boolean).length;
const readingTime=m=>Math.max(1,Math.ceil(wordCount(m)/200));
const meetingStart=m=>{const n=String(m.pertemuan).match(/\d+/);return n?Number(n[0]):0};
function layout(){
 const cur=document.body.dataset.page;
 const links=PAGES.map(([h,l])=>`<a href="${h}" class="${h===cur||(cur==="detail-materi.html"&&h==="materi.html")?"active":""}">${l}</a>`).join("");
 document.body.insertAdjacentHTML("afterbegin",`<header class="site-header"><div class="wrap"><a class="logo" href="index.html"><i data-lucide="book-open"></i>ISBD Learning Space</a><button class="menu-btn" id="menuBtn" aria-label="Buka menu" aria-expanded="false"><i data-lucide="menu"></i></button><nav class="nav" id="nav">${links}</nav></div></header>`);
 document.body.insertAdjacentHTML("beforeend",`<footer class="site-footer"><div class="wrap"><div><a class="logo" href="index.html">ISBD Learning Space</a><p>Proyek akademik mahasiswa, Mata Kuliah Ilmu Sosial Budaya Dasar.</p></div><div>${links}</div></div></footer><button id="toTop" aria-label="Kembali ke atas"><i data-lucide="arrow-up"></i></button>`);
 const nav=$("#nav"),btn=$("#menuBtn");
 btn.onclick=()=>{const o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o)};
 const top=$("#toTop");top.onclick=()=>scrollTo({top:0,behavior:"smooth"});
 addEventListener("scroll",()=>top.classList.toggle("show",scrollY>400));
}
const card=m=>`<article class="card"><span class="meta">Pertemuan ${esc(m.pertemuan)}</span><h3>${esc(m.title)}</h3><p>${esc(m.desc)}</p>${m.status==="tersedia"?`<p class="card-info">${m.sections.length} sub-bab <span aria-hidden="true">·</span> ±${readingTime(m)} menit baca</p><a class="btn card-cta" href="detail-materi.html?id=${encodeURIComponent(m.id)}">Baca Materi <span aria-hidden="true">→</span></a>`:`<span class="badge soon">Segera hadir</span>`}</article>`;
function home(){$("#featured").innerHTML=MATERIALS.filter(m=>m.status==="tersedia").slice().sort((a,b)=>meetingStart(a)-meetingStart(b)).slice(0,3).map(card).join("")}
function list(){
 let f="Semua",q="";const box=$("#list");
 const draw=()=>{const r=MATERIALS.filter(m=>(f==="Semua"||m.kategori===f)&&(m.title+" "+m.desc+" "+m.pertemuan).toLowerCase().includes(q)).slice().sort((a,b)=>meetingStart(a)-meetingStart(b));
  if(!r.length){box.innerHTML=`<p class="empty">Tidak ada materi yang cocok. Coba kata kunci lain atau pilih “Semua”.</p>`;return}
  const content=[];
  let group="";
  r.forEach(m=>{
   const nextGroup=m.kategori==="Sebelum UTS"?"UTS":"UAS";
   if(f==="Semua"&&nextGroup!==group){
    const icon=nextGroup==="UTS"?"clipboard-check":"graduation-cap";
    const range=nextGroup==="UTS"?"1–8":"8–15";
    const label=nextGroup==="UTS"?"Ujian Tengah Semester":"Ujian Akhir Semester";
    content.push(`<article class="exam-divider"><i data-lucide="${icon}"></i><div><strong>Materi ${nextGroup} · Pertemuan ${range}</strong><span>${label}</span></div></article>`);
   }
   content.push(card(m));
   group=nextGroup;
  });
  box.innerHTML=content.join("");
  if(window.lucide)lucide.createIcons();
 };
 $("#q").oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
 document.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");f=c.dataset.f;draw()});
 draw();
}
function detail(){
 const id=new URLSearchParams(location.search).get("id"),m=MATERIALS.find(x=>x.id===id),root=$("#detail");
 if(!m||m.status!=="tersedia"){root.innerHTML=`<div class="wrap narrow article"><h1>Materi tidak ditemukan</h1><p>Materi ini belum tersedia atau tautannya salah.</p><a class="btn" href="materi.html">Lihat daftar materi</a></div>`;return}
 document.title=m.title+" | ISBD Learning Space";
 const ok=MATERIALS.filter(x=>x.status==="tersedia").slice().sort((a,b)=>meetingStart(a)-meetingStart(b)),k=ok.indexOf(m),pv=ok[k-1],nx=ok[k+1];
 const sec=s=>`<h2>${esc(s.h)}</h2>${s.p?`<p>${esc(s.p)}</p>`:""}${s.p2?`<p>${esc(s.p2)}</p>`:""}${s.items?`<ul>${s.items.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${s.ex?`<div class="example"><b>Contoh penerapan:</b> ${esc(s.ex)}</div>`:""}`;
 root.innerHTML=`<div class="wrap narrow"><nav class="crumbs"><a href="index.html">Beranda</a> / <a href="materi.html">Materi</a> / ${esc(m.title)}</nav>
 <div class="article-actions"><button class="btn" id="printArticle" type="button"><i data-lucide="printer"></i> Cetak / Simpan PDF</button></div>
 <article class="article"><span class="meta">Pertemuan ${esc(m.pertemuan)} · ${esc(m.kategori)}</span><h1>${esc(m.title)}</h1><p>${esc(m.intro)}</p>
 <div class="notice">Ringkasan ini disusun dari slide kuliah dosen. Rujuk slide asli untuk versi lengkap.</div>
 ${m.sections.map(sec).join("")}<h2>Poin penting</h2><ul>${m.kesimpulan.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
 <h2>Referensi</h2><ul class="refs">${m.refs.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
 <nav class="pager" aria-label="Navigasi materi">${pv?`<a class="pager-card" href="detail-materi.html?id=${encodeURIComponent(pv.id)}"><span class="pager-label">← Sebelumnya</span><strong>${esc(pv.title)}</strong></a>`:`<span class="pager-spacer"></span>`}${nx?`<a class="pager-card nx" href="detail-materi.html?id=${encodeURIComponent(nx.id)}"><span class="pager-label">Selanjutnya →</span><strong>${esc(nx.title)}</strong></a>`:`<span class="pager-spacer"></span>`}</nav></article></div>`;
 const article=$(".article",root),notice=$(".notice",article),headings=Array.from(article.querySelectorAll("h2"));
 const tocItems=headings.map((heading,i)=>{const id=`bab-${i+1}`;heading.id=id;return `<li><a href="#${id}">${esc(heading.textContent)}</a></li>`}).join("");
 notice.insertAdjacentHTML("afterend",`<nav class="toc" aria-label="Daftar Isi Bab Ini"><strong>Daftar Isi Bab Ini</strong><ol>${tocItems}</ol></nav>`);
 $("#printArticle",root).addEventListener("click",()=>window.print());
}
document.addEventListener("DOMContentLoaded",()=>{layout();const p=document.body.dataset.page;
 if(p==="index.html")home();if(p==="materi.html")list();if(p==="detail-materi.html")detail();if(window.lucide)lucide.createIcons()});
