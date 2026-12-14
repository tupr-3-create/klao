// ===== Navbar + Footer ใช้ร่วมกันทุกหน้า (แก้ที่นี่ที่เดียว) =====
const NAV = [
  ['index.html', 'หน้าแรก'], ['about.html', 'เกี่ยวกับฉัน'], ['projects.html', 'ผลงาน'],
  ['activities.html', 'กิจกรรม & เกียรติบัตร'], ['contact.html', 'ติดต่อ']
];
const page = document.body.dataset.page;
const link = (h, t, m) => `<a href="${h}" class="${m ? 'block py-2' : 'px-3 py-2'} rounded-full text-sm font-medium transition ${page === h ? 'bg-rose-400 text-white' : 'text-stone-700 hover:bg-rose-100'}">${t}</a>`;

document.getElementById('navbar').innerHTML = `
<header class="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-rose-100">
  <nav class="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
    <a href="index.html" class="font-heading font-semibold text-lg text-rose-500">สมหญิง ใจดี<span class="text-stone-400 font-normal text-sm ml-2">Portfolio</span></a>
    <div class="hidden md:flex items-center gap-1">${NAV.map(n => link(...n)).join('')}</div>
    <button id="menuBtn" class="md:hidden p-2 rounded-lg hover:bg-rose-100" aria-label="เปิดเมนู">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </nav>
  <div id="mobileMenu" class="hidden md:hidden px-5 pb-3 border-t border-rose-100">${NAV.map(n => link(n[0], n[1], true)).join('')}</div>
</header>`;
document.getElementById('menuBtn').onclick = () => document.getElementById('mobileMenu').classList.toggle('hidden');

document.getElementById('footer').innerHTML = `
<footer class="bg-rose-50 border-t border-rose-100 mt-20">
  <div class="max-w-6xl mx-auto px-5 py-10 grid gap-6 md:grid-cols-3 text-sm text-stone-600">
    <div><p class="font-heading font-semibold text-rose-500 text-lg">สมหญิง ใจดี</p><p class="mt-2">นักเรียนชั้น ม.6 โรงเรียนตัวอย่างวิทยา<br>เป้าหมาย: คณะวิศวกรรมศาสตร์ สาขาคอมพิวเตอร์</p></div>
    <div><p class="font-semibold text-stone-800 mb-2">เมนู</p><div class="flex flex-col gap-1">${NAV.map(n => `<a class="hover:text-rose-500" href="${n[0]}">${n[1]}</a>`).join('')}</div></div>
    <div><p class="font-semibold text-stone-800 mb-2">ติดต่อ</p><p>somying.example@email.com<br>081-234-5678<br>IG: @somying.portfolio</p></div>
  </div>
  <p class="text-center text-xs text-stone-400 pb-6">© 2026 Student Portfolio · เพื่อประกอบการสมัคร TCAS รอบ Portfolio</p>
</footer>`;

// ===== รูปไหนโหลดไม่ได้ จะแสดงภาพสำรอง (ไม่ให้รูปแตก) =====
const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#fee2e2"/><text x="50%" y="50%" fill="#f87171" font-size="28" text-anchor="middle" font-family="sans-serif">Image</text></svg>');
document.querySelectorAll('img').forEach(i => i.addEventListener('error', () => { i.src = FALLBACK; }, { once: true }));

// ===== ปิด Modal / Lightbox ด้วยปุ่ม Esc =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('[data-overlay]').forEach(o => o.classList.add('hidden'));
});
