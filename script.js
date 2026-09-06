const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const stories = [...document.querySelectorAll(".story[data-category]")];
const dialog = document.querySelector("[data-gallery-dialog]");
const galleryImage = document.querySelector("[data-gallery-image]");
const galleryTitle = document.querySelector("[data-gallery-title]");
const galleryCounter = document.querySelector("[data-gallery-counter]");

let galleryItems = [];
let galleryIndex = 0;

function syncHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  nav?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
}

function renderGallery() {
  if (!galleryItems.length || !galleryImage) return;
  galleryIndex = (galleryIndex + galleryItems.length) % galleryItems.length;
  galleryImage.src = galleryItems[galleryIndex];
  galleryImage.alt = `${galleryTitle?.textContent || "Project"}, photo ${galleryIndex + 1}`;
  if (galleryCounter) galleryCounter.textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
}

function openGallery(story) {
  galleryItems = (story.dataset.gallery || "").split("|").filter(Boolean);
  galleryIndex = 0;
  const title = story.querySelector("h3")?.textContent || "Project gallery";
  if (galleryTitle) galleryTitle.textContent = title;
  renderGallery();
  dialog?.showModal();
  document.body.classList.add("is-locked");
}

function closeGallery() {
  dialog?.close();
  document.body.classList.remove("is-locked");
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

menuButton?.addEventListener("click", () => {
  const open = nav?.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(Boolean(open)));
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    stories.forEach((story) => {
      const categories = story.dataset.category.split(" ");
      story.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

document.querySelectorAll("[data-open-gallery]").forEach((button) => {
  button.addEventListener("click", () => openGallery(button.closest(".story")));
});

document.querySelector("[data-gallery-close]")?.addEventListener("click", closeGallery);
document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => { galleryIndex -= 1; renderGallery(); });
document.querySelector("[data-gallery-next]")?.addEventListener("click", () => { galleryIndex += 1; renderGallery(); });

dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) closeGallery();
});

dialog?.addEventListener("close", () => document.body.classList.remove("is-locked"));

window.addEventListener("keydown", (event) => {
  if (!dialog?.open) return;
  if (event.key === "ArrowLeft") { galleryIndex -= 1; renderGallery(); }
  if (event.key === "ArrowRight") { galleryIndex += 1; renderGallery(); }
});

window.addEventListener("load", () => window.lucide?.createIcons());
