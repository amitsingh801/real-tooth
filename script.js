/**
 * Realtooth Dental Clinic Landing Page JavaScript
 * Handles Navigation, Modals, Forms, Accordions & Interactive Widgets
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const siteHeader = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const closeDrawer = document.getElementById('closeDrawer');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  
  // Modal Elements
  const appointmentModal = document.getElementById('appointmentModal');
  const closeModalBtn = document.getElementById('closeModal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const modalTreatmentSelect = document.getElementById('modalTreatment');
  const modalBranchSelect = document.getElementById('modalBranch');
  const modalMessageInput = document.getElementById('modalMessage');

  // Form Elements
  const heroBookingForm = document.getElementById('heroBookingForm');
  const modalBookingForm = document.getElementById('modalBookingForm');
  const toastNotification = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');

  // FAQ Items
  const faqItems = document.querySelectorAll('.faq-item');

  /* --------------------------------------------------------------------------
     1. Sticky Header & Scroll To Top
     -------------------------------------------------------------------------- */
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header Shadow
    if (scrollPos > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }

    // Scroll to Top visibility
    if (scrollPos > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }

    // Active Navigation Link Highlighting
    highlightActiveNav();
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* --------------------------------------------------------------------------
     2. Mobile Drawer Navigation
     -------------------------------------------------------------------------- */
  function openMobileMenu() {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileMenu);
  if (closeDrawer) closeDrawer.addEventListener('click', closeMobileMenu);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileMenu);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* --------------------------------------------------------------------------
     3. Active Nav Link on Scroll
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');

  function highlightActiveNav() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        desktopNavLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. FAQ Accordion Interaction
     -------------------------------------------------------------------------- */
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherBtn = otherItem.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked item
      if (!isOpen) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --------------------------------------------------------------------------
     5. Appointment Modal Controls & Prefills
     -------------------------------------------------------------------------- */
  function openModal(prefillData = {}) {
    if (prefillData.treatment && modalTreatmentSelect) {
      // Find closest matching option or set value
      const options = Array.from(modalTreatmentSelect.options);
      const match = options.find(opt => opt.text.toLowerCase().includes(prefillData.treatment.toLowerCase()) || opt.value.toLowerCase().includes(prefillData.treatment.toLowerCase()));
      if (match) modalTreatmentSelect.value = match.value;
    }

    if (prefillData.branch && modalBranchSelect) {
      modalBranchSelect.value = prefillData.branch;
    }

    if (prefillData.doctor && modalMessageInput) {
      modalMessageInput.value = `Consultation request with ${prefillData.doctor}`;
    }

    appointmentModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    appointmentModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const treatment = btn.getAttribute('data-treatment');
      const branch = btn.getAttribute('data-branch');
      const doctor = btn.getAttribute('data-doctor');

      openModal({ treatment, branch, doctor });
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  // Close when clicking modal backdrop
  appointmentModal.addEventListener('click', (e) => {
    if (e.target === appointmentModal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && appointmentModal.classList.contains('open')) {
      closeModal();
      closeMobileMenu();
    }
  });

  /* --------------------------------------------------------------------------
     6. Toast Notifications
     -------------------------------------------------------------------------- */
  let toastTimer;
  function showToast(title, message) {
    clearTimeout(toastTimer);
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    toastNotification.classList.add('show');

    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 5000);
  }

  /* --------------------------------------------------------------------------
     7. Form Validation & Submissions
     -------------------------------------------------------------------------- */
  // Hero Form Submit
  if (heroBookingForm) {
    heroBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('heroName').value.trim();
      const phone = document.getElementById('heroPhone').value.trim();
      const branch = document.getElementById('heroBranch').value;
      const concern = document.getElementById('heroConcern').value;

      if (!phone || phone.length < 10) {
        showToast('Invalid Phone Number', 'Please enter a valid 10-digit mobile number.');
        return;
      }

      // Simulate Successful Appointment Request
      showToast(
        `Thank You, ${name}! 🎉`,
        `Your appointment at Realtooth (${branch}) has been received. Our coordinator will call ${phone} shortly to confirm.`
      );

      heroBookingForm.reset();
    });
  }

  // Modal Form Submit
  if (modalBookingForm) {
    modalBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName').value.trim();
      const phone = document.getElementById('modalPhone').value.trim();
      const branch = document.getElementById('modalBranch').value;
      const treatment = document.getElementById('modalTreatment').value;

      if (!phone || phone.length < 10) {
        showToast('Invalid Phone Number', 'Please enter a valid 10-digit mobile number.');
        return;
      }

      closeModal();

      showToast(
        `Appointment Booked, ${name}! 🦷`,
        `We have scheduled your ${treatment} consultation at our ${branch} branch. We will reach out to ${phone} with slot confirmation.`
      );

      modalBookingForm.reset();
    });
  }
});
