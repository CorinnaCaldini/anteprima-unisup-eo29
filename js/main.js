// Lightbox nativo <dialog> condiviso per tutte le gallerie (progetti & edizioni)
function initSlideLightbox() {
  const lightbox = document.getElementById('slide-lightbox');
  const galleries = document.querySelectorAll('[data-lightbox-gallery]');
  if (!lightbox || !galleries.length || lightbox.dataset.lbBound === 'true') return;
  lightbox.dataset.lbBound = 'true';

  const lbImg = lightbox.querySelector('[data-lightbox-img]');
  const lbCaption = lightbox.querySelector('[data-lightbox-caption]');
  const lbCounter = lightbox.querySelector('[data-lightbox-counter]');
  const lbPrev = lightbox.querySelector('[data-lightbox-prev]');
  const lbNext = lightbox.querySelector('[data-lightbox-next]');
  let currentItems = [];
  let currentIndex = 0;

  const showSlide = (idx) => {
    if (!currentItems.length) return;
    currentIndex = (idx + currentItems.length) % currentItems.length;
    const trigger = currentItems[currentIndex];
    const img = trigger.querySelector('img');
    if (!img) return;
    lbImg.src = trigger.dataset.fullSrc || img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = trigger.dataset.caption || img.alt;
    lbCounter.textContent = `${currentIndex + 1} / ${currentItems.length}`;
    const single = currentItems.length <= 1;
    if (lbPrev) lbPrev.hidden = single;
    if (lbNext) lbNext.hidden = single;
  };

  galleries.forEach((gallery) => {
    const items = Array.from(gallery.querySelectorAll('[data-lightbox-item]'));
    items.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        currentItems = items;
        showSlide(idx);
        lightbox.showModal();
      });
    });
  });

  lbPrev?.addEventListener('click', () => showSlide(currentIndex - 1));
  lbNext?.addEventListener('click', () => showSlide(currentIndex + 1));

  lightbox.addEventListener('keydown', (e) => {
    if (currentItems.length <= 1) return;
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
  });

  // Fallback light-dismiss per browser senza closedby="any" (es. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = lightbox.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e);
    });
    lightbox.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e)) lightbox.close();
    });
  }
}

window.initSlideLightbox = initSlideLightbox;

document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle (con chiusura su Escape e click sui link)
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (toggle && navList) {
    const closeMenu = () => {
      navList.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    navList.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('in'));
    }
  }

  // Filtri categoria (es. pagina Blog)
  const filterButtons = document.querySelectorAll('.filter-bar [data-filter]');
  if (filterButtons.length) {
    const filterableItems = document.querySelectorAll('[data-category]');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        const filter = btn.dataset.filter;
        filterableItems.forEach((item) => {
          const match = filter === 'tutti' || item.dataset.category === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // Gestione anteprima locale per form Netlify
  const isLocalPreview =
    location.protocol === 'file:' ||
    location.hostname === 'localhost' ||
    location.hostname === '127.0.0.1';
  if (isLocalPreview) {
    document.querySelectorAll('form[data-netlify="true"]').forEach((form) => {
      const statusBox = form.querySelector('.form-status');
      if (!statusBox) return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        statusBox.textContent =
          'Anteprima locale: quando il sito sarà online su Netlify/Cloudflare, questo modulo invierà il messaggio direttamente a elisa.orlandini29@gmail.com.';
        statusBox.classList.add('is-visible');
      });
    });
  }

  initSlideLightbox();
});
