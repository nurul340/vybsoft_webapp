const header = document.querySelector("[data-elevate]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const cursorGlow = document.querySelector(".cursor-glow");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader);

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    header.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("pointermove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const chips = document.querySelectorAll(".chip");
const projectCards = document.querySelectorAll(".project-card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

const processContent = {
  discover: {
    kicker: "Step 1",
    title: "Understand your business flow",
    text:
      "We map your customers, daily tasks, products, pain points, and growth goals before deciding what the software should do.",
  },
  design: {
    kicker: "Step 2",
    title: "Design the screens people will actually use",
    text:
      "We create clean journeys for admins, staff, and customers so the app feels simple even when the business logic is deep.",
  },
  build: {
    kicker: "Step 3",
    title: "Develop, test, and refine",
    text:
      "We build responsive interfaces, connect the needed data, test common workflows, and improve the product with feedback.",
  },
  launch: {
    kicker: "Step 4",
    title: "Launch with growth in mind",
    text:
      "We prepare the website or app for real users with performance, SEO basics, analytics, and practical next-step support.",
  },
};

const processTabs = document.querySelectorAll(".process-tab");
const processKicker = document.getElementById("processKicker");
const processTitle = document.getElementById("processTitle");
const processText = document.getElementById("processText");

processTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    processTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const content = processContent[tab.dataset.step];
    processKicker.textContent = content.kicker;
    processTitle.textContent = content.title;
    processText.textContent = content.text;
  });
});

const recommendations = {
  sell:
    "Start with a fast e-commerce website connected to WhatsApp, payments, and product catalog management.",
  manage:
    "Start with an inventory dashboard and mobile-friendly admin app for stock, sales, alerts, and simple reports.",
  customers:
    "Start with a customer app prototype covering product browsing, repair status, reorder flow, and support chat.",
  brand:
    "Start with a polished one-page website that explains your services, builds trust, and captures enquiries.",
};

const projectGoal = document.getElementById("projectGoal");
const estimateResult = document.getElementById("estimateResult");

projectGoal.addEventListener("change", () => {
  estimateResult.textContent = recommendations[projectGoal.value];
});

const modal = document.getElementById("featureModal");
const modalTitle = document.getElementById("modalTitle");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalList = document.getElementById("modalList");
const modalClose = document.querySelector(".modal-close");

const modalContent = {
  inventory: {
    eyebrow: "Operations app",
    title: "Mobile Repair Inventory",
    features: [
      "Product catalog for covers, chargers, speakers, parts, and accessories",
      "Low-stock alerts with supplier and purchase-price tracking",
      "Daily sales view with profit estimates and simple billing flow",
      "Repair job tracking for customer device status and delivery dates",
    ],
  },
  customer: {
    eyebrow: "Customer app",
    title: "Repair Shop Customer App",
    features: [
      "Browse accessories and request availability before visiting the shop",
      "Track repair status using a phone number or service ticket",
      "Quick reorder for repeat products and saved customer details",
      "Direct WhatsApp, call, and location actions from the app home screen",
    ],
  },
};

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    const content = modalContent[button.dataset.openModal];
    modalEyebrow.textContent = content.eyebrow;
    modalTitle.textContent = content.title;
    modalList.innerHTML = content.features.map((feature) => `<li>${feature}</li>`).join("");
    modal.showModal();
  });
});

modalClose.addEventListener("click", () => modal.close());

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`New ${data.get("type")} enquiry for VybSoft`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nBusiness: ${data.get("business")}\nProject type: ${data.get(
      "type"
    )}\n\nMessage:\n${data.get("message") || "I would like to discuss a project."}`
  );

  window.location.href = `mailto:hello@vybsoft.com?subject=${subject}&body=${body}`;
  formNote.textContent = "Your email app should open with the project details ready.";
});
