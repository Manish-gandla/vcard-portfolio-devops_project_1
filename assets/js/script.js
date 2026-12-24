
'use strict';

// ==========================================
// ELEMENT TOGGLE FUNCTION
// ==========================================

const elementToggleFunc = (elem) => {
  if (elem) elem.classList.toggle("active");
};


// ==========================================
// SIDEBAR
// ==========================================

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", () => {
    elementToggleFunc(sidebar);
  });
}


// ==========================================
// TESTIMONIAL MODAL (OPTIONAL)
// ==========================================

const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = () => {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
};

testimonialsItem.forEach((item) => {
  item.addEventListener("click", function () {
    if (!modalImg || !modalTitle || !modalText) return;

    const avatar = this.querySelector("[data-testimonials-avatar]");
    const title = this.querySelector("[data-testimonials-title]");
    const text = this.querySelector("[data-testimonials-text]");

    if (avatar && title && text) {
      modalImg.src = avatar.src;
      modalImg.alt = avatar.alt;
      modalTitle.textContent = title.textContent;
      modalText.textContent = text.textContent;
      testimonialsModalFunc();
    }
  });
});

if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
}

if (overlay) {
  overlay.addEventListener("click", testimonialsModalFunc);
}


// ==========================================
// PORTFOLIO FILTER
// ==========================================

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = (selectedValue) => {
  filterItems.forEach((item) => {
    const category = item.dataset.category;

    if (selectedValue === "all" || selectedValue === category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

selectItems.forEach((item) => {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();

    if (selectValue) {
      selectValue.innerText = this.innerText;
    }

    if (select) {
      select.classList.remove("active");
    }

    filterFunc(selectedValue);
  });
});

filterBtn.forEach((button) => {
  button.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();

    if (selectValue) {
      selectValue.innerText = this.innerText;
    }

    filterBtn.forEach((btn) => btn.classList.remove("active"));
    this.classList.add("active");

    filterFunc(selectedValue);
  });
});


// ==========================================
// CONTACT FORM (OPTIONAL)
// ==========================================

const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {
  const updateFormButton = () => {
    formBtn.disabled = !form.checkValidity();
  };

  formInputs.forEach((input) => {
    input.addEventListener("input", updateFormButton);
  });

  updateFormButton();
}


// ==========================================
// PAGE NAVIGATION
// ==========================================

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const targetPage = this.textContent.trim().toLowerCase();

    const matchingPage = document.querySelector(
      `[data-page="${targetPage}"]`
    );

    if (!matchingPage) {
      console.error("Page not found:", targetPage);
      return;
    }

    // Hide all pages
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    // Remove active state from all navigation links
    navigationLinks.forEach((navLink) => {
      navLink.classList.remove("active");
    });

    // Activate selected page and navigation link
    matchingPage.classList.add("active");
    this.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

console.log("Portfolio JavaScript loaded successfully.");
