document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year current
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar automatically after clicking a nav link
  const navbarCollapseEl = document.getElementById("navbarNav");
  const navLinks = document.querySelectorAll("#navbarNav .nav-link");
  if (navbarCollapseEl && window.bootstrap) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapseEl, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992 && navbarCollapseEl.classList.contains("show")) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 3. Service Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceItems = document.querySelectorAll(".service-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      // Update active button styles
      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-ft-navy");
        b.classList.add("btn-outline-secondary");
      });
      btn.classList.add("active", "btn-ft-navy");
      btn.classList.remove("btn-outline-secondary");

      // Show/hide matching service cards
      serviceItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        const matches = selectedFilter === "all" || category === selectedFilter;
        item.classList.toggle("d-none", !matches);
      });
    });
  });

  // 4. Populate Service Scope Modal dynamically
  const serviceModalEl = document.getElementById("serviceModal");
  if (serviceModalEl) {
    serviceModalEl.addEventListener("show.bs.modal", (event) => {
      const triggerBtn = event.relatedTarget;
      if (!triggerBtn) return;

      const title = triggerBtn.getAttribute("data-title") || "Service Details";
      const badge = triggerBtn.getAttribute("data-badge") || "Consulting";
      const desc = triggerBtn.getAttribute("data-desc") || "";
      const deliverablesRaw = triggerBtn.getAttribute("data-deliverables") || "";

      const modalTitle = serviceModalEl.querySelector("#serviceModalLabel");
      const modalBadge = serviceModalEl.querySelector("#modalBadge");
      const modalDesc = serviceModalEl.querySelector("#modalDescription");
      const modalDeliverables = serviceModalEl.querySelector("#modalDeliverables");
      const modalRequestBtn = serviceModalEl.querySelector("#modalRequestBtn");
      const serviceTopicSelect = document.getElementById("serviceTopic");

      if (modalTitle) modalTitle.textContent = title;
      if (modalBadge) modalBadge.textContent = badge;
      if (modalDesc) modalDesc.textContent = desc;

      if (modalDeliverables) {
        modalDeliverables.innerHTML = "";
        deliverablesRaw
          .split(",")
          .map((d) => d.trim())
          .filter(Boolean)
          .forEach((itemText) => {
            const li = document.createElement("li");
            li.className = "list-group-item px-0 py-1 d-flex align-items-center gap-2";
            li.innerHTML = `<i class="bi bi-check-circle-fill text-success"></i><span>${itemText}</span>`;
            modalDeliverables.appendChild(li);
          });
      }

      // Pre-select the service in the contact form when user clicks "Request This Service"
      if (modalRequestBtn && serviceTopicSelect) {
        modalRequestBtn.onclick = () => {
          const matchingOption = Array.from(serviceTopicSelect.options).find(
            (opt) => opt.value.toLowerCase() === title.toLowerCase()
          );
          if (matchingOption) {
            serviceTopicSelect.value = matchingOption.value;
          }
        };
      }
    });
  }

  // 5. Contact Form Client-Side Validation & Feedback
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");

  if (inquiryForm && formFeedback) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!inquiryForm.checkValidity()) {
        inquiryForm.classList.add("was-validated");
        formFeedback.className = "alert alert-danger mb-4";
        formFeedback.innerHTML =
          '<i class="bi bi-exclamation-triangle-fill me-2"></i>Please complete all required fields highlighted below.';
        return;
      }

      const nameVal = document.getElementById("fullName")?.value.trim() || "there";
      const topicVal = document.getElementById("serviceTopic")?.value || "your inquiry";

      formFeedback.className = "alert alert-success mb-4";
      formFeedback.innerHTML =
        `<i class="bi bi-check-circle-fill me-2"></i>Thank you, <strong>${escapeHtml(nameVal)}</strong>! ` +
        `Your inquiry regarding <strong>${escapeHtml(topicVal)}</strong> has been recorded for this demo.`;

      inquiryForm.reset();
      inquiryForm.classList.remove("was-validated");
    });
  }
});

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
