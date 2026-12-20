
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menu = document.getElementById("menu");
const navlinks = document.getElementById("navlinks");

if (menu && navlinks) {
  menu.addEventListener("click", () => {
    const isOpen = navlinks.classList.toggle("open");
    menu.setAttribute("aria-expanded", isOpen);
  });

  navlinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navlinks.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    });
  });
}


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


// ==========================================
// SCROLL REVEAL ANIMATIONS
// Matches CSS: .reveal.is-visible
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => {
    element.classList.add("is-visible");
  });
}


// ==========================================
// PROJECT PHOTO GALLERY
// Matches CSS: .lightbox.open
// ==========================================

const lightbox = document.getElementById("lightbox");
const galleryTitle = document.getElementById("galleryTitle");
const galleryImage = document.getElementById("galleryImage");
const galleryCount = document.getElementById("galleryCount");
const galleryHint = document.getElementById("galleryHint");

const galleryClose = document.getElementById("galleryClose");
const galleryPrev = document.getElementById("galleryPrev");
const galleryNext = document.getElementById("galleryNext");

let galleryImages = [];
let currentImageIndex = 0;
let galleryRequest = 0;


// ==========================================
// CHECK IF IMAGE EXISTS
// ==========================================

function checkImage(url) {
  return new Promise(resolve => {
    const image = new Image();

    image.onload = () => resolve(url);
    image.onerror = () => resolve(null);

    image.src = url;
  });
}


// ==========================================
// OPEN GALLERY
// ==========================================

async function openGallery(button) {
  const requestId = ++galleryRequest;

  const title = button.dataset.title || "Project photos";

  const imagePaths = (button.dataset.images || "")
    .split("|")
    .map(path => path.trim())
    .filter(path => path.length > 0);

  galleryTitle.textContent = title;
  galleryCount.textContent = "Loading photos...";
  galleryHint.textContent = "";

  // Use the CSS class defined in style.css.
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");

  galleryImage.style.display = "none";
  galleryPrev.style.display = "none";
  galleryNext.style.display = "none";

  // Test every image.
  const results = await Promise.all(
    imagePaths.map(checkImage)
  );

  // Prevent an older gallery request from replacing a newer one.
  if (requestId !== galleryRequest) return;

  // Only successfully loaded images are counted.
  galleryImages = results.filter(path => path !== null);

  currentImageIndex = 0;

  if (galleryImages.length === 0) {
    galleryCount.textContent = "0 / 0";
    galleryHint.textContent =
      "No photos found. Check the filenames in your images folder.";
    return;
  }

  showGalleryImage();
}


// ==========================================
// DISPLAY CURRENT IMAGE
// ==========================================

function showGalleryImage() {
  if (galleryImages.length === 0) return;

  galleryImage.src = galleryImages[currentImageIndex];
  galleryImage.style.display = "block";

  // Actual loaded image count.
  galleryCount.textContent =
    `${currentImageIndex + 1} / ${galleryImages.length}`;

  // Hide arrows if there is only one photo.
  const hasMultipleImages = galleryImages.length > 1;

  galleryPrev.style.display = hasMultipleImages ? "flex" : "none";
  galleryNext.style.display = hasMultipleImages ? "flex" : "none";

  galleryHint.textContent = hasMultipleImages
    ? "Use arrows or keyboard ← → to browse"
    : "1 photo available";
}


// ==========================================
// PREVIOUS IMAGE
// ==========================================

function previousImage() {
  if (galleryImages.length <= 1) return;

  currentImageIndex =
    (currentImageIndex - 1 + galleryImages.length) %
    galleryImages.length;

  showGalleryImage();
}


// ==========================================
// NEXT IMAGE
// ==========================================

function nextImage() {
  if (galleryImages.length <= 1) return;

  currentImageIndex =
    (currentImageIndex + 1) % galleryImages.length;

  showGalleryImage();
}


// ==========================================
// CLOSE GALLERY
// ==========================================

function closeGallery() {
  galleryRequest++;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("modal-open");

  galleryImage.src = "";

  galleryImages = [];
  currentImageIndex = 0;
}


// ==========================================
// PROJECT BUTTONS
// ==========================================

document.querySelectorAll(".view-project").forEach(button => {
  button.addEventListener("click", () => {
    openGallery(button);
  });
});


// ==========================================
// GALLERY CONTROLS
// ==========================================

if (galleryPrev) {
  galleryPrev.addEventListener("click", previousImage);
}

if (galleryNext) {
  galleryNext.addEventListener("click", nextImage);
}

if (galleryClose) {
  galleryClose.addEventListener("click", closeGallery);
}


// ==========================================
// CLICK OUTSIDE TO CLOSE
// ==========================================

if (lightbox) {
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeGallery();
    }
  });
}


// ==========================================
// KEYBOARD CONTROLS
// ==========================================

document.addEventListener("keydown", event => {
  if (!lightbox || !lightbox.classList.contains("open")) return;

  if (event.key === "Escape") {
    closeGallery();
  }

  if (event.key === "ArrowLeft") {
    previousImage();
  }

  if (event.key === "ArrowRight") {
    nextImage();
  }
});
