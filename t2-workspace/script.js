// Update this list with the real internal URLs once your applications are deployed.
// Keep each application in its own repository and deployment.
const tools = [
  {
    name: "MailMarket",
    category: "Email operations",
    description: "A workspace for managing and working with email marketing data.",
    icon: "✉",
    status: "Live",
    url: "#",
    cta: "Open MailMarket"
  },
  {
    name: "Image Workspace",
    category: "Creative utilities",
    description: "A tool for working with images and preparing visual assets.",
    icon: "▧",
    status: "Live",
    url: "ImageWorkspace/index.html",
    cta: "Open Image Workspace"
  },
  {
    name: "More tools",
    category: "Coming next",
    description: "Additional utilities will appear here as they become available.",
    icon: "✧",
    status: "Coming soon",
    url: "",
    cta: "Coming soon"
  }
];

const grid = document.getElementById("toolsGrid");
const count = document.getElementById("toolCount");

function renderTools() {
  grid.innerHTML = "";
  tools.forEach((tool) => {
    const available = Boolean(tool.url && tool.url !== "#");
    const card = document.createElement("article");
    card.className = `tool-card${available ? "" : " disabled"}`;

    const top = document.createElement("div");
    top.className = "tool-card-top";
    const icon = document.createElement("div");
    icon.className = "tool-icon";
    icon.textContent = tool.icon;
    const status = document.createElement("span");
    status.className = `tool-status${tool.status === "Coming soon" ? " soon" : ""}`;
    status.textContent = tool.status;
    top.append(icon, status);

    const category = document.createElement("div");
    category.className = "tool-category";
    category.textContent = tool.category;
    const title = document.createElement("h3");
    title.textContent = tool.name;
    const description = document.createElement("p");
    description.textContent = tool.description;
    const link = document.createElement(available ? "a" : "span");
    link.className = "tool-open";
    link.textContent = tool.cta;
    const arrow = document.createElement("span");
    arrow.textContent = available ? "↗" : "…";
    link.append(arrow);
    if (available) {
      link.href = tool.url;
      link.target = "_self";
      link.rel = "noopener";
      link.setAttribute("aria-label", `Open ${tool.name}`);
    }
    card.append(top, category, title, description, link);
    grid.append(card);
  });
  count.textContent = tools.length;
}
renderTools();

// Creator photograph lightbox.
const photoModal = document.getElementById("photoModal");
const openPhoto = document.getElementById("openPhoto");
const closePhoto = document.getElementById("closePhoto");
const modalImage = document.getElementById("modalImage");

openPhoto.addEventListener("click", () => {
  photoModal.hidden = false;
  if (!modalImage.complete || modalImage.naturalWidth === 0) {
    photoModal.classList.add("no-photo");
  } else {
    photoModal.classList.remove("no-photo");
  }
  closePhoto.focus();
});
function hidePhoto() {
  photoModal.hidden = true;
  openPhoto.focus();
}
closePhoto.addEventListener("click", hidePhoto);
photoModal.addEventListener("click", (event) => {
  if (event.target === photoModal) hidePhoto();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !photoModal.hidden) hidePhoto();
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
