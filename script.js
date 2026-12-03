document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  const filterButtons = document.querySelectorAll('.filter-btn');
  const directionRows = document.querySelectorAll('.direction-row');

  const modal = document.getElementById('booking-modal');
  const modalClose = document.getElementById('modal-close');
  const openBookingButtons = document.querySelectorAll('[data-open-booking]');

  const bookingFormWrap = document.getElementById('booking-form-wrap');
  const bookingSuccess = document.getElementById('booking-success');
  const bookingForm = document.getElementById('booking-form');
  const bookingReset = document.getElementById('booking-reset');

  const nameInput = document.getElementById('booking-name');
  const phoneInput = document.getElementById('booking-phone');
  const styleSelect = document.getElementById('booking-style');
  const levelSelect = document.getElementById('booking-level');
  const errorName = document.getElementById('error-name');
  const errorPhone = document.getElementById('error-phone');
  const successSummary = document.getElementById('success-summary');

  let lastFocusedElement = null;

  // Mobile menu
  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      setMobileMenu(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // Direction filters
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });

      directionRows.forEach((row) => {
        const categories = (row.getAttribute('data-category') || '').split(' ');
        const shouldShow = filter === 'all' || categories.includes(filter);
        row.hidden = !shouldShow;
      });
    });
  });

  // Modal open / close
  function openModal(preselectedStyle) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    setMobileMenu(false);

    if (bookingFormWrap && bookingSuccess) {
      bookingFormWrap.hidden = false;
      bookingSuccess.hidden = true;
    }

    if (errorName) errorName.hidden = true;
    if (errorPhone) errorPhone.hidden = true;
    if (nameInput) nameInput.removeAttribute('aria-invalid');
    if (phoneInput) phoneInput.removeAttribute('aria-invalid');

    if (preselectedStyle && styleSelect) {
      const hasOption = Array.from(styleSelect.options).some(
        (opt) => opt.value === preselectedStyle
      );
      if (hasOption) {
        styleSelect.value = preselectedStyle;
      }
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    if (nameInput) {
      nameInput.focus();
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  openBookingButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const style = btn.getAttribute('data-open-booking');
      openModal(style);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (bookingReset) {
    bookingReset.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  // Form validation and submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const phoneDigits = phoneVal.replace(/\D/g, '');

      let valid = true;

      if (nameVal.length < 2) {
        if (errorName) errorName.hidden = false;
        if (nameInput) nameInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (errorName) errorName.hidden = true;
        if (nameInput) nameInput.removeAttribute('aria-invalid');
      }

      if (phoneDigits.length < 10) {
        if (errorPhone) errorPhone.hidden = false;
        if (phoneInput) phoneInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (errorPhone) errorPhone.hidden = true;
        if (phoneInput) phoneInput.removeAttribute('aria-invalid');
      }

      if (!valid) return;

      const selectedStyle = styleSelect ? styleSelect.value : 'Пробное занятие';
      const selectedLevel = levelSelect ? levelSelect.value : '';

      if (successSummary) {
        successSummary.textContent = `${nameVal}, заявка на «${selectedStyle}» (${selectedLevel}) принята. Для быстрого подтверждения времени напишите администратору ВКонтакте или позвоните.`;
      }

      if (bookingFormWrap && bookingSuccess) {
        bookingFormWrap.hidden = true;
        bookingSuccess.hidden = false;
      }

      bookingForm.reset();
    });
  }
});
