document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      const open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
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

  // Lightbox nativo <dialog> per gallerie slide (es. Oltre la soglia)
  const lightbox = document.getElementById('slide-lightbox');
  const galleries = document.querySelectorAll('[data-lightbox-gallery]');
  if (lightbox && galleries.length) {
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
      const img = currentItems[currentIndex].querySelector('img');
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = img.alt;
      lbCounter.textContent = `${currentIndex + 1} / ${currentItems.length}`;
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
});
