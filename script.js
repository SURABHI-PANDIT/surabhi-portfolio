/* =============================================================
   PORTFOLIO JAVASCRIPT
   Handles theme switching, mobile navigation, active section
   links, project filtering, email copy, and contact form note.
   ============================================================= */

document.addEventListener('DOMContentLoaded', function () {
  initThemeToggle();
  initMobileMenu();
  initActiveSectionNav();
  initProjectFilters();
  initContactControls();
  initFooterYear();
});

/* -------------------------------------------------------------
   1. Light / Dark Theme Toggle (saved in localStorage)
   ------------------------------------------------------------- */
function initThemeToggle() {
  var toggleBtn = document.querySelector('.theme-toggle');
  if (!toggleBtn) return;

  function updateLabel() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    toggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }

  updateLabel();

  toggleBtn.addEventListener('click', function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio-theme', 'dark');
    }
    updateLabel();
  });
}

/* -------------------------------------------------------------
   2. Responsive Mobile Navigation Menu
   ------------------------------------------------------------- */
function initMobileMenu() {
  var menuBtn = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (!menuBtn || !mobileMenu) return;

  function closeMenu() {
    mobileMenu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
  }

  menuBtn.addEventListener('click', function () {
    var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenu.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
    menuBtn.setAttribute(
      'aria-label',
      isOpen ? 'Open navigation menu' : 'Close navigation menu'
    );
  });

  // Close menu after clicking a navigation link
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close menu when resizing back to desktop width or pressing Escape
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu();
  });
}

/* -------------------------------------------------------------
   3. Highlight Active Section in Desktop Nav (Homepage Only)
   ------------------------------------------------------------- */
function initActiveSectionNav() {
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length === 0 || navLinks.length === 0) return;

  function updateActiveLink() {
    var scrollPos = window.scrollY + 120;
    var currentId = '';

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var targetId = link.getAttribute('href').slice(1);
      link.classList.toggle('active', targetId === currentId);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* -------------------------------------------------------------
   4. Category Filtering (Projects Page)
   ------------------------------------------------------------- */
function initProjectFilters() {
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('#projects-grid .project-card');
  var countEl = document.getElementById('project-count');
  var emptyMsg = document.getElementById('no-projects-msg');

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selected = btn.getAttribute('data-filter');
      var visibleCount = 0;

      filterButtons.forEach(function (item) {
        item.classList.toggle('active', item === btn);
      });

      projectCards.forEach(function (card) {
        var matches =
          selected === 'all' || card.getAttribute('data-category') === selected;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent =
          visibleCount === 1
            ? 'Showing 1 project'
            : 'Showing ' + visibleCount + ' projects';
      }

      if (emptyMsg) {
        emptyMsg.hidden = visibleCount > 0;
      }
    });
  });
}

/* -------------------------------------------------------------
   5. Contact Actions (Copy Email + Optional Message Form)
   ------------------------------------------------------------- */
function initContactControls() {
  var copyBtn = document.getElementById('copy-email-btn');
  var emailEl = document.getElementById('email-value');

  if (copyBtn && emailEl) {
    copyBtn.addEventListener('click', function () {
      var email = emailEl.textContent.trim();
      if (!navigator.clipboard) return;

      navigator.clipboard.writeText(email).then(function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () {
          copyBtn.textContent = 'Copy';
        }, 1800);
      });
    });
  }

  var toggleFormBtn = document.getElementById('toggle-message-form');
  var formPanel = document.getElementById('contact-form-panel');
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');

  if (toggleFormBtn && formPanel) {
    toggleFormBtn.addEventListener('click', function () {
      var isHidden = formPanel.hidden;
      formPanel.hidden = !isHidden;
      toggleFormBtn.setAttribute('aria-expanded', String(isHidden));
      toggleFormBtn.textContent = isHidden ? 'Close Form' : 'Send a Message';
      if (statusEl) statusEl.hidden = true;
    });
  }

  if (form && statusEl) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameInput = form.elements.namedItem('name');
      var senderName = nameInput ? nameInput.value.trim() : '';
      var emailAddress = emailEl ? emailEl.textContent.trim() : 'the email above';

      statusEl.textContent =
        'Thank you' +
        (senderName ? ', ' + senderName : '') +
        '. This static portfolio does not send emails automatically — please message ' +
        emailAddress +
        ' directly.';
      statusEl.hidden = false;
      form.reset();
    });
  }
}

/* -------------------------------------------------------------
   6. Keep Footer Year Current
   ------------------------------------------------------------- */
function initFooterYear() {
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
