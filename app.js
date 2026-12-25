// -------------------------------------------------------------
// 2027 名古屋親子之旅 - Interactive Client Logic
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initFilterControls();
  initScrollSpy();
});

// Scroll to specific element smoothly
function scrollToElement(id) {
  const target = document.getElementById(id);
  if (target) {
    const navHeight = document.getElementById('sticky-nav')?.offsetHeight || 60;
    const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navHeight - 16;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// Day Filter Logic
function initFilterControls() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dayCards = document.querySelectorAll('.day-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetDay = btn.getAttribute('data-day');

      dayCards.forEach(card => {
        if (targetDay === 'all') {
          card.style.display = 'block';
          card.style.opacity = '1';
        } else {
          if (card.id === targetDay) {
            card.style.display = 'block';
            card.style.opacity = '1';
            // Scroll smoothly to this single day
            scrollToElement(targetDay);
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });
}

// Scrollspy for Sticky Navigation
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-item');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}
