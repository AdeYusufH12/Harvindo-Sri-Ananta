// drop down burger menu
const menuBtn = document.getElementById("menuBtn")

if(menuBtn){
  document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuIcon = document.getElementById("menuIcon");
    let isOpen = false;

    menuBtn.addEventListener("click", function () {
      if (!isOpen) {
        mobileMenu.classList.remove("max-h-0", "opacity-0");
        mobileMenu.classList.add("max-h-96", "opacity-100");
        menuIcon.textContent = "✕";
        isOpen = true;
      } else {
        mobileMenu.classList.remove("max-h-96", "opacity-100");
        mobileMenu.classList.add("max-h-0", "opacity-0");
        menuIcon.textContent = "☰";
        isOpen = false;
      }
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("max-h-96", "opacity-100");
        mobileMenu.classList.add("max-h-0", "opacity-0");
        menuIcon.textContent = "☰";
        isOpen = false;
      });
    });
  });
}

// Search Bar + Pagination
const searchInput = document.getElementById('searchInput');
const paginationEl = document.getElementById('pagination');
const notFound = document.getElementById('not-found');

if (searchInput && paginationEl && notFound) {
  const PER_PAGE = 5;
  let currentPage = 1;
  let filtered = [];

  function getAllItems() {
    return Array.from(document.querySelectorAll('.artikel-item'));
  }

  function getSearchText(item) {
    const judul = item.querySelector('.artikel-judul')?.textContent.toLowerCase() || '';
    const desc  = item.querySelector('.artikel-desc')?.textContent.toLowerCase() || '';
    return judul + ' ' + desc;
  }

  function render() {
    const items = getAllItems();
    items.forEach(item => item.style.display = 'none');

    if (filtered.length === 0) {
      notFound.classList.remove('hidden');
      paginationEl.innerHTML = '';
      return;
    }

    notFound.classList.add('hidden');
    const start = (currentPage - 1) * PER_PAGE;
    const end   = start + PER_PAGE;
    filtered.slice(start, end).forEach(item => item.style.display = 'block');
    renderPagination();
  }

  function renderPagination() {
    const totalPages = Math.ceil(filtered.length / PER_PAGE);
    paginationEl.innerHTML = '';
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
      const btn = document.createElement('button');
      btn.textContent = i;
      btn.className = [
        'w-10 h-10 rounded-lg text-sm font-semibold transition',
        i === currentPage
          ? 'bg-green-500 text-white'
          : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'
      ].join(' ');

      btn.addEventListener('click', () => {
        currentPage = i;
        render();
        document.getElementById('artikel-container')
          .scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      paginationEl.appendChild(btn);
    }
  }

  function applySearch() {
    const keyword = searchInput.value.toLowerCase().trim();
    const items = getAllItems();
    filtered = keyword
      ? items.filter(item => getSearchText(item).includes(keyword))
      : items;
    currentPage = 1;
    render();
  }

  filtered = getAllItems();
  render();

  let debounceTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applySearch, 250);
  });
}

// Function CopyLink
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = document.getElementById('copyText');
    btn.textContent = 'Tersalin!';
    setTimeout(() => btn.textContent = 'Salin Link', 2000);
  });
}

// Floating WA Button Tooltip
function showTooltip() {
  const tooltip = document.getElementById('wa-tooltip');
  if (!tooltip) return;
  tooltip.classList.remove('opacity-0', 'translate-x-4');
  tooltip.classList.add('opacity-100', 'translate-x-0');

  setTimeout(() => {
    tooltip.classList.remove('opacity-100', 'translate-x-0');
    tooltip.classList.add('opacity-0', 'translate-x-4');
  }, 3000);
}

const tooltipEl = document.getElementById('wa-tooltip');
if (tooltipEl) {
  setTimeout(showTooltip, 2000);
  setInterval(showTooltip, 2 * 60 * 1000);
}

// Buat Translate EN/ID
async function loadLang(lang) {
  try {
    const res = await fetch(`/lang/${lang}.json`);
    const data = await res.json();
 
    // Update semua elemen dengan data-key
    document.querySelectorAll('[data-key]').forEach(el => {
      const key = el.dataset.key;
      if (data[key]) el.textContent = data[key];
    });
 
    // Update placeholder input/textarea dengan data-key-placeholder
    document.querySelectorAll('[data-key-placeholder]').forEach(el => {
      const key = el.dataset.keyPlaceholder;
      if (data[key]) el.placeholder = data[key];
    });
 
    // Simpan preferensi bahasa
    localStorage.setItem('lang', lang);
 
    // Update label tombol (kebalikan dari bahasa aktif)
    const label = lang === 'id' ? '🌐 EN' : '🌐 ID';
    const btnDesktop = document.getElementById('lang-btn');
    const btnMobile  = document.getElementById('lang-btn-mobile');
    if (btnDesktop) btnDesktop.textContent = label;
    if (btnMobile)  btnMobile.textContent  = label;
 
    // Update atribut lang di <html>
    document.documentElement.lang = lang;
 
  } catch (err) {
    console.error('Gagal load bahasa:', err);
  }
}
 
// Inisialisasi toggle — jalankan hanya jika tombol ada di halaman ini
const langBtnDesktop = document.getElementById('lang-btn');
const langBtnMobile  = document.getElementById('lang-btn-mobile');
 
function toggleLang() {
  const current = localStorage.getItem('lang') || 'id';
  loadLang(current === 'id' ? 'en' : 'id');
}
 
if (langBtnDesktop) langBtnDesktop.addEventListener('click', toggleLang);
if (langBtnMobile)  langBtnMobile.addEventListener('click', toggleLang);
 
// Load bahasa saat halaman dibuka
loadLang(localStorage.getItem('lang') || 'id');


// Galery Script untuk Produk Tractor
// Gallery Tractor
var galleryMain = document.getElementById('gallery-main');
if (galleryMain) {
  var galleryImages = [
    'assets/images/produk-tractor-1.jpeg',
    'assets/images/produk-tractor-2.jpeg',
    'assets/images/produk-tractor-3.jpeg',
    'assets/images/produk-tractor-4.jpeg'
  ];
  var currentIndex = 0;
  var slideshowTimer;

  window.gallerySwitch = function(index) {
    galleryMain.style.opacity = '0';
    setTimeout(function() {
      galleryMain.src = galleryImages[index];
      galleryMain.style.opacity = '1';
    }, 200);
    for (var i = 0; i < galleryImages.length; i++) {
      var thumb = document.getElementById('thumb-' + i);
      if (i === index) {
        thumb.classList.add('border-green-500', 'opacity-100');
        thumb.classList.remove('border-transparent', 'opacity-60');
      } else {
        thumb.classList.remove('border-green-500', 'opacity-100');
        thumb.classList.add('border-transparent', 'opacity-60');
      }
    }
    currentIndex = index;
    clearInterval(slideshowTimer);
    slideshowTimer = setInterval(autoSlide, 4000);
  };

  function autoSlide() {
    var next = (currentIndex + 1) % galleryImages.length;
    gallerySwitch(next);
  }

  slideshowTimer = setInterval(autoSlide, 4000);
}

// Lightbox Tractor
if (document.getElementById('lightbox')) {
  var lbIndex = 0;
  var lbImages = [
    'assets/images/produk-tractor-1.jpeg',
    'assets/images/produk-tractor-2.jpeg',
    'assets/images/produk-tractor-3.jpeg',
    'assets/images/produk-tractor-4.jpeg'
  ];

  window.lightboxOpen = function(index) {
    lbIndex = index;
    var lb = document.getElementById('lightbox');
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    lightboxUpdate();
  };

  window.lightboxClose = function(e) {
    if (e && e.target !== document.getElementById('lightbox')) return;
    var lb = document.getElementById('lightbox');
    lb.style.display = 'none';
    document.body.style.overflow = '';
  };

  window.lightboxNav = function(dir, e) {
    if (e) e.stopPropagation();
    lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
    lightboxUpdate();
  };

  window.lightboxGoTo = function(index, e) {
    if (e) e.stopPropagation();
    lbIndex = index;
    lightboxUpdate();
  };

  function lightboxUpdate() {
    document.getElementById('lightbox-img').src = lbImages[lbIndex];
    var dots = document.querySelectorAll('.lightbox-dot');
    dots.forEach(function(d, i) {
      d.style.background = i === lbIndex ? 'white' : 'rgba(255,255,255,0.4)';
    });
  }

  document.addEventListener('keydown', function(e) {
    var lb = document.getElementById('lightbox');
    if (lb.style.display === 'none') return;
    if (e.key === 'ArrowRight') lightboxNav(1, null);
    if (e.key === 'ArrowLeft') lightboxNav(-1, null);
    if (e.key === 'Escape') { lb.style.display = 'none'; document.body.style.overflow = ''; }
  });
}

// Gallery + Lightbox Produk Combine
(function () {
  var main = document.getElementById('cg-main');
  if (!main) return; // bukan halaman produk combine

  var images = [
    'assets/images/product-combine-1.jpeg',
    'assets/images/product-combine-2.jpeg',
    'assets/images/product-combine-3.jpeg',
    'assets/images/product-combine-4.jpeg'
  ];
  var thumbs = document.querySelectorAll('.cg-thumb');
  var lb = document.getElementById('cg-lightbox');
  var lbImg = document.getElementById('cg-lb-img');
  var lbDots = document.querySelectorAll('.cg-lb-dot');
  var current = 0;
  var timer = null;

  function show(index) {
    current = (index + images.length) % images.length;

    // Foto utama (fade)
    main.style.opacity = '0';
    setTimeout(function () {
      main.src = images[current];
      main.style.opacity = '1';
    }, 200);

    // Thumbnail aktif
    thumbs.forEach(function (t, i) {
      t.classList.toggle('active', i === current);
    });

    // Lightbox (kalau sedang terbuka)
    lbImg.src = images[current];
    lbDots.forEach(function (d, i) {
      d.classList.toggle('active', i === current);
    });
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(function () { show(current + 1); }, 4000);
  }
  function stopAuto() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  // Klik thumbnail
  thumbs.forEach(function (t) {
    t.addEventListener('click', function () {
      show(parseInt(t.getAttribute('data-index'), 10));
      startAuto();
    });
  });

  // Buka lightbox
  main.addEventListener('click', function () {
    lbImg.src = images[current];
    lbDots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    stopAuto();
  });

  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    startAuto();
  }

  document.getElementById('cg-lb-close').addEventListener('click', closeLb);
  document.getElementById('cg-lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  document.getElementById('cg-lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  lbDots.forEach(function (d) {
    d.addEventListener('click', function (e) {
      e.stopPropagation();
      show(parseInt(d.getAttribute('data-index'), 10));
    });
  });
  lbImg.addEventListener('click', function (e) { e.stopPropagation(); });
  lb.addEventListener('click', closeLb);

  // Keyboard
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  startAuto();
})();

// Galeri Dokumentasi (galeri.html)
(function () {
  var grid = document.getElementById('gl-grid');
  if (!grid) return; // bukan halaman galeri

  var items = Array.prototype.slice.call(grid.querySelectorAll('.gl-item'));
  var filters = document.querySelectorAll('.gl-filter');
  var lb = document.getElementById('gl-lightbox');
  var lbImg = document.getElementById('gl-lb-img');
  var lbCap = document.getElementById('gl-lb-caption');
  var lbCount = document.getElementById('gl-lb-count');
  var visible = [];
  var current = 0;

  function getVisible() {
    return items.filter(function (it) { return !it.classList.contains('hide'); });
  }

  // Filter kategori
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.toggle('active', b === btn); });
      items.forEach(function (it) {
        var show = (f === 'all' || it.getAttribute('data-category') === f);
        it.classList.toggle('hide', !show);
      });
    });
  });

  function show(index) {
    current = (index + visible.length) % visible.length;
    var it = visible[current];
    var img = it.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = it.getAttribute('data-caption') || '';
    lbCount.textContent = (current + 1) + ' / ' + visible.length;
  }

  function openLb(item) {
    visible = getVisible();
    show(visible.indexOf(item));
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach(function (it) {
    it.addEventListener('click', function () { openLb(it); });
  });

  document.getElementById('gl-lb-close').addEventListener('click', closeLb);
  document.getElementById('gl-lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  document.getElementById('gl-lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  lbImg.addEventListener('click', function (e) { e.stopPropagation(); });
  lb.addEventListener('click', closeLb);

  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
})();

// ===== NOTIFIKASI PUSH (OneSignal) - hanya di halaman artikel =====
(function () {
  var path = window.location.pathname;
  var isArtikel = path === '/artikel.html' || path.indexOf('/artikel/') === 0;
  if (!isArtikel) return;

  var s = document.createElement('script');
  s.src = 'https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';
  s.defer = true;
  document.head.appendChild(s);

  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async function (OneSignal) {
    await OneSignal.init({
      appId: 'f20c0ef9-5d56-4ff0-bfb9-bf4a4aa95fd9',
      promptOptions: {
        slidedown: {
          prompts: [{
            type: 'push',
            autoPrompt: true,
            text: {
              actionMessage: 'Ikuti Harvindo Sri Ananta untuk info artikel dan promo terbaru.',
              acceptButton: 'Ikuti',
              cancelButton: 'Nanti Saja'
            },
            delay: { pageViews: 1, timeDelay: 15 }
          }]
        }
      }
    });
  });
})();

// ===== GALERI: putar video di jendela sendiri =====
(function () {
  var grid = document.getElementById('gl-grid');
  var modal = document.getElementById('gl-video-modal');
  if (!grid || !modal) return;
  var box = document.getElementById('gl-vm-box');
  var cap = document.getElementById('gl-vm-caption');
  var closeBtn = document.getElementById('gl-vm-close');

  function closeModal() {
    modal.hidden = true;
    box.innerHTML = '';
    document.body.style.overflow = '';
  }

  function openModal(item) {
    var mp4 = item.getAttribute('data-video');
    var yt = item.getAttribute('data-youtube');
    var el;
    if (yt) {
      el = document.createElement('iframe');
      el.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) + '?autoplay=1&rel=0';
      el.allow = 'autoplay; encrypted-media; picture-in-picture';
      el.allowFullscreen = true;
      el.title = item.getAttribute('data-caption') || 'Video';
    } else if (mp4) {
      el = document.createElement('video');
      el.src = mp4;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.preload = 'metadata';
    } else { return; }
    box.innerHTML = '';
    box.appendChild(el);
    cap.textContent = item.getAttribute('data-caption') || '';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  grid.addEventListener('click', function (e) {
    var item = e.target.closest('.gl-video');
    if (!item) return;
    e.preventDefault();
    e.stopPropagation();
    openModal(item);
  }, true);

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
})();