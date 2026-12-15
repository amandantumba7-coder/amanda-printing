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
