const quoteForm = document.querySelector("#quote-form");

quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const message = [
        "Hello Amanda Printing, I would like to request a quote.",
        `Name: ${formData.get("name")}`,
        `Email or phone: ${formData.get("contact")}`,
        `Product: ${formData.get("product")}`,
        `Quantity: ${formData.get("quantity") || "Not specified"}`,
        `Project details: ${formData.get("details") || "Not specified"}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/27731648692?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// Add uploaded work here: { src: "Assets/gallery/photo-1.jpg", alt: "Description" }
const galleryImages = [];
const galleryGrid = document.querySelector("#gallery-grid");
const galleryLightbox = document.querySelector("#gallery-lightbox");
const galleryLightboxImage = galleryLightbox.querySelector("img");
const galleryLightboxClose = galleryLightbox.querySelector(".gallery-lightbox-close");

if (galleryImages.length === 0) {
    galleryGrid.innerHTML = `
        <div class="gallery-empty">
            <div>
                <strong>Work samples coming soon</strong>
                <span>New printing projects will appear here</span>
            </div>
        </div>
    `;
} else {
    galleryImages.forEach((image) => {
        const button = document.createElement("button");
        button.className = "gallery-item";
        button.type = "button";
        button.setAttribute("aria-label", `View ${image.alt}`);
        button.innerHTML = `<img src="${image.src}" alt="${image.alt}" loading="lazy">`;
        button.addEventListener("click", () => openGalleryLightbox(image));
        galleryGrid.appendChild(button);
    });
}

function openGalleryLightbox(image) {
    galleryLightboxImage.src = image.src;
    galleryLightboxImage.alt = image.alt;
    galleryLightbox.classList.add("open");
    galleryLightboxClose.focus();
}

function closeGalleryLightbox() {
    galleryLightbox.classList.remove("open");
    galleryLightboxImage.src = "";
}

galleryLightboxClose.addEventListener("click", closeGalleryLightbox);
galleryLightbox.addEventListener("click", (event) => {
    if (event.target === galleryLightbox) closeGalleryLightbox();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeGalleryLightbox();
});
