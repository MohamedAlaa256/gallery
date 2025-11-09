const galleryImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-content');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;
let scale = 1;
let isDragging = false;
let startX, startY, translateX = 0, translateY = 0;

function openLightbox(index) {
  currentIndex = index;
  lightbox.style.display = 'flex';
  lightboxImg.src = galleryImages[currentIndex].src;
  resetZoom();
}

galleryImages.forEach((img, index) => {
  img.onclick = () => openLightbox(index);
});

closeBtn.onclick = () => lightbox.style.display = 'none';
lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.style.display = 'none'; };

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  openLightbox(currentIndex);
};

prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  openLightbox(currentIndex);
};

lightboxImg.addEventListener('wheel', (e) => {
  e.preventDefault();
  scale += e.deltaY * -0.001;
  scale = Math.min(Math.max(1, scale), 4);
  updateTransform();
});

lightboxImg.addEventListener('mousedown', (e) => {
  if (scale <= 1) return;
  isDragging = true;
  startX = e.clientX - translateX;
  startY = e.clientY - translateY;
  lightboxImg.style.cursor = "grabbing";
});

window.addEventListener('mouseup', () => {
  isDragging = false;
  lightboxImg.style.cursor = scale > 1 ? "grab" : "default";
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  translateX = e.clientX - startX;
  translateY = e.clientY - startY;
  updateTransform();
});

function resetZoom() {
  scale = 1;
  translateX = 0;
  translateY = 0;
  updateTransform();
}

function updateTransform() {
  lightboxImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
}

lightboxImg.onmousedown = () => false;

document.addEventListener('keydown', (e) => {
  if (e.key === "Escape") {
    lightbox.style.display = 'none';
  }
});

document.addEventListener('keydown', (e) => {
  if (lightbox.style.display !== 'flex') return;

  if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    openLightbox(currentIndex);
  }

  if (e.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentIndex);
  }
});
