const STORAGE_KEY = "casinhaPageContent";

function getPageContent() {
  const defaults = window.DEFAULT_PAGE_CONTENT || {};
  const fileOverrides = window.PAGE_CONTENT_OVERRIDES || {};

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...defaults, ...saved, ...fileOverrides };
  } catch {
    return { ...defaults, ...fileOverrides };
  }
}

const page = getPageContent();
const checkoutLinks = {
  complete: page.checkoutComplete,
  upsell: page.checkoutUpsell,
  basic: page.checkoutBasic,
};
const metaPixelOffers = {
  basic: {
    content_name: "Kit Básico de Casinhas de Boneca",
    content_ids: ["kit-casinhas-basico"],
    content_type: "product",
    value: 14.9,
    currency: "BRL",
    num_items: 1,
  },
  complete: {
    content_name: "Kit Premium - Coleção Completa",
    content_ids: ["kit-casinhas-premium"],
    content_type: "product",
    value: 24.9,
    currency: "BRL",
    num_items: 1,
  },
  upsell: {
    content_name: "Kit Premium com Desconto Secreto",
    content_ids: ["kit-casinhas-upsell"],
    content_type: "product",
    value: 14.9,
    currency: "BRL",
    num_items: 1,
  },
};
const carouselImages = page.carouselImages || [];

function appendCurrentSearch(url) {
  if (!url || !window.location.search) return url;

  const search = window.location.search.slice(1);
  if (!search) return url;

  return `${url}${url.includes("?") ? "&" : "?"}${search}`;
}

function trackMetaInitiateCheckout(offerKey) {
  if (typeof fbq !== "function") return false;

  const offer = metaPixelOffers[offerKey];
  if (!offer) return false;

  fbq("track", "InitiateCheckout", offer);
  return true;
}

function setHtml(selector, value) {
  const element = document.querySelector(selector);
  if (element && value !== undefined) element.innerHTML = value;
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element && value !== undefined) element.textContent = value;
}

function setImage(selector, src, alt) {
  const image = document.querySelector(selector);
  if (!image) return;
  if (src) image.src = src;
  if (alt) image.alt = alt;
}

function setHeroMedia(src) {
  const current = document.querySelector(".hero-media, .hero-image");
  if (!current || !src) return;

  const isVideo = /\.(webm|mp4|ogg)(\?.*)?$/i.test(src);
  const media = document.createElement(isVideo ? "video" : "img");
  media.className = `hero-image hero-media${isVideo ? " hero-video" : ""}`;

  if (isVideo) {
    media.autoplay = true;
    media.muted = true;
    media.loop = true;
    media.playsInline = true;
    const source = document.createElement("source");
    source.src = src;
    source.type = src.endsWith(".mp4") ? "video/mp4" : "video/webm";
    media.appendChild(source);
  } else {
    media.src = src;
    media.alt = "Imagem principal do produto";
  }

  current.replaceWith(media);
}

function renderEditableContent() {
  document.title = "Kit Casinhas Mágicas de Boneca em Papel";
  setText(".announcement", page.announcement);
  setText(".bonus-pill", page.bonusPill);
  setHtml(".hero h1", page.heroTitle);
  setHeroMedia(page.heroImage);
  setHtml(".hero-copy", page.heroCopy);
  document.querySelectorAll('[data-scroll="#pricing"]').forEach((button) => {
    button.textContent = page.heroButton;
  });
  setText(".delivery", page.delivery);
  setText(".preview h2", page.previewTitle);
  setText(".preview .lead", page.previewLead);
  setText(".urgency h2", page.urgencyTitle);
  setHtml(".ideal h2", page.idealTitle);
  setText(".product h2", page.productTitle);
  setHtml(".product .lead", page.productLead);
  setImage(".product-image", page.productImage, "Imagem do produto");
  setText(".feature-box h3", page.productBoxTitle);
  setText(".feature-box p", page.productBoxFooter);
  setText(".section-tag", page.bonusTag);
  setText(".bonus h2", page.bonusTitle);
  setText(".bonus > .container > p", page.bonusSubtitle);
  setText(".pricing h2", page.pricingTitle);
  setText(".offer-note", page.offerNote);
  setText(".plan.basic h3", page.basicTitle);
  setImage(".plan.basic img", page.basicImage, page.basicTitle);
  setText(".plan.basic p", page.basicDescription);
  setText(".plan.basic .price", page.basicPrice);
  setText(".plan.basic span", page.basicInstallments);
  setText("#basicButton", page.basicButton);
  setText(".best-seller", page.bestSeller);
  setText(".plan.complete h3", page.completeTitle);
  setImage(".plan.complete img", page.completeImage, page.completeTitle);
  setText(".old-price", page.completeOldPrice);
  setText(".plan.complete .old-price + span", page.completePriceLabel);
  setText(".pink-price", page.completePrice);
  setText(".save", page.completeSavings);
  setText('[data-buy="complete"]', page.completeButton);
  setText(".limited", page.limitedOffer);
  setText(".faq h2", page.faqTitle);
  setText("#modalTitle", page.modalTitle);
  setHtml(".modal-card p", page.modalText);
  setText(".modal-primary", page.modalPrimary);
  setText(".modal-link", page.modalSecondary);
  setText("footer strong", page.footerPiracy);

  const footerLines = document.querySelectorAll("footer span");
  [page.footerWarning, page.footerRights, page.footerSecurity].forEach((line, index) => {
    if (footerLines[index]) footerLines[index].textContent = line;
  });

  const idealGrid = document.querySelector(".ideal-grid");
  idealGrid.innerHTML = (page.idealCards || [])
    .map(
      (card) => `
        <article>
          <span>${card.icon || ""}</span>
          <h3>${card.title || ""}</h3>
          <p>${card.text || ""}</p>
        </article>
      `
    )
    .join("");

  document.querySelector(".feature-box ul").innerHTML = (page.productFeatures || [])
    .map((item) => `<li>${item}</li>`)
    .join("");

  document.querySelector(".plan.complete ul").innerHTML = (page.completeFeatures || [])
    .map((item) => `<li>${item}</li>`)
    .join("");

  document.querySelector(".faq .container").innerHTML =
    `<h2>${page.faqTitle}</h2>` +
    (page.faq || [])
      .map(
        (item) => `
          <details>
            <summary>${item.question || ""}</summary>
            <p>${item.answer || ""}</p>
          </details>
        `
      )
      .join("");
}

renderEditableContent();

let carouselIndex = 0;
const carouselImage = document.querySelector("#carouselImage");
const carouselCounter = document.querySelector("#carouselCounter");
const carouselDots = document.querySelector("#carouselDots");

function renderCarousel() {
  if (!carouselImages.length) return;
  carouselImage.src = carouselImages[carouselIndex];
  carouselImage.alt = `Preview do produto ${carouselIndex + 1}`;
  carouselCounter.textContent = `${carouselIndex + 1} / ${carouselImages.length}`;
  carouselDots.innerHTML = carouselImages
    .map(
      (_, index) =>
        `<button class="${index === carouselIndex ? "active" : ""}" aria-label="Ver imagem ${
          index + 1
        }" data-carousel-index="${index}"></button>`
    )
    .join("");
}

function changeSlide(step) {
  if (!carouselImages.length) return;
  carouselIndex = (carouselIndex + step + carouselImages.length) % carouselImages.length;
  renderCarousel();
}

document.querySelector(".prev").addEventListener("click", () => changeSlide(-1));
document.querySelector(".next").addEventListener("click", () => changeSlide(1));
carouselDots.addEventListener("click", (event) => {
  const target = event.target.closest("[data-carousel-index]");
  if (!target) return;
  carouselIndex = Number(target.dataset.carouselIndex);
  renderCarousel();
});

setInterval(() => changeSlide(1), 3000);
renderCarousel();

document.querySelector("#bonusGrid").innerHTML = (page.bonuses || [])
  .map(
    (bonus) => `
      <article class="bonus-card">
        <div class="bonus-label">${bonus.label || ""}</div>
        <img src="${bonus.image || ""}" alt="${bonus.title || ""}" loading="lazy" />
        <h3>${bonus.title || ""}</h3>
        <p>${bonus.description || ""}</p>
      </article>
    `
  )
  .join("");

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-buy]").forEach((button) => {
  button.addEventListener("click", () => {
    const offerKey = button.dataset.buy;
    const checkoutUrl = appendCurrentSearch(checkoutLinks[offerKey]);
    const tracked = trackMetaInitiateCheckout(offerKey);

    window.setTimeout(
      () => {
        window.location.href = checkoutUrl;
      },
      tracked ? 180 : 0
    );
  });
});

const modal = document.querySelector("#modal");
document.querySelector("#basicButton").addEventListener("click", () => {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
});
