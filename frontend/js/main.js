document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 01. MOBILE NAVIGATION
    // ==========================================

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (menuButton && nav) {

        const closeMenu = () => {
            nav.classList.remove("open");
            menuButton.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        };

        menuButton.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");

            menuButton.classList.toggle("active", isOpen);
            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

        document.addEventListener("click", event => {
            if (
                nav.classList.contains("open") &&
                !nav.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }
        });
    }


    // ==========================================
    // 02. LUXURY HEADER SCROLL EFFECT
    // ==========================================

    const header = document.querySelector(".site-header");

    const updateHeader = () => {
        if (!header) return;

        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 35
        );
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    // ==========================================
    // 03. REDUCED MOTION SUPPORT
    // ==========================================

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // 04. SCROLL REVEAL ANIMATIONS
    // ==========================================

    let revealObserver = null;

    if (!reduceMotion && "IntersectionObserver" in window) {

        revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );
    }

    const observeReveals = (container = document) => {

        if (!revealObserver) return;

        const revealTargets = container.querySelectorAll(
            ".section-heading, .intro-copy, .image-frame, " +
            ".content-card, .room-card, .price-band, .day-info, " +
            ".experience-tile, .staff-placeholder, .contact-section"
        );

        revealTargets.forEach((element, index) => {

            if (element.classList.contains("reveal-on-scroll")) {
                return;
            }

            element.classList.add("reveal-on-scroll");

            if (
                element.classList.contains("content-card") ||
                element.classList.contains("experience-tile") ||
                element.classList.contains("room-card")
            ) {
                element.style.transitionDelay =
                    `${(index % 4) * 75}ms`;
            }

            revealObserver.observe(element);
        });
    };


    // ==========================================
    // 05. CONTENT FORMATTING
    // ==========================================

    const money = value => {

        if (value === null || value === undefined) {
            return "To be confirmed";
        }

        return `R${Number(value).toLocaleString("en-ZA")}`;
    };

    const escapeHTML = value => {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );
    };


    // ==========================================
    // 06. REUSABLE CONTENT CARD
    // ==========================================

    const makeCard = (item, kicker, priceText) => {

        const image = escapeHTML(item.image);
        const name = escapeHTML(item.name);
        const description = escapeHTML(item.description);
        const category = escapeHTML(kicker);

        return `
            <article class="content-card">

                <div
                    class="card-image"
                    style="background-image: url('${image}')"
                    role="img"
                    aria-label="${name}"
                ></div>

                <div class="card-body">

                    <span class="card-kicker">${category}</span>

                    <h3>${name}</h3>

                    <p>${description}</p>

                    ${priceText
                        ? `<div class="card-price">${priceText}</div>`
                        : ""
                    }

                </div>

            </article>
        `;
    };


    // ==========================================
    // 07. LOAD MOSHAVILLE CONTENT
    // ==========================================

    const data = window.MoshavilleData;


    // ==========================================
    // 08. INTERACTIVE ACCOMMODATION GALLERIES
    // ==========================================

    const accommodation = document.getElementById(
        "accommodation-grid"
    );

    if (
        data &&
        accommodation &&
        Array.isArray(data.accommodation)
    ) {

        accommodation.classList.add("accommodation-grid");

        accommodation.innerHTML = data.accommodation.map(
            (item, roomIndex) => {

                const name = escapeHTML(item.name);
                const description = escapeHTML(item.description);

                const category = escapeHTML(
                    item.category || "ACCOMMODATION"
                );

                const capacity = escapeHTML(
                    item.capacity || "Guest accommodation"
                );

                const images = Array.isArray(item.images) &&
                               item.images.length
                    ? item.images
                    : [
                        {
                            label: "Room photographs coming soon",
                            placeholder: true
                        }
                    ];

                const firstImage = images[0];

                const firstImageStyle =
                    firstImage.src && !firstImage.placeholder
                        ? `background-image: url('${escapeHTML(firstImage.src)}')`
                        : "";

                const placeholderClass =
                    firstImage.placeholder || !firstImage.src
                        ? "gallery-placeholder"
                        : "";

                const price = item.price !== null &&
                              item.price !== undefined
                    ? `
                        <div class="room-price">
                            <strong>${money(item.price)}</strong>
                            <span>${escapeHTML(item.unit)}</span>
                        </div>
                    `
                    : `
                        <div class="room-price room-price-pending">
                            <strong>Enquire for pricing</strong>
                            <span>Contact our reservations team</span>
                        </div>
                    `;

                const amenities = Array.isArray(item.amenities)
                    ? item.amenities
                    : [];

                const bookingLink =
                    `reservations.html?room=${encodeURIComponent(item.name)}`;

                return `
                    <article class="room-card" data-room-index="${roomIndex}">

                        <!-- ROOM IMAGE GALLERY -->

                        <div class="room-gallery">

                            <div
                                class="room-gallery-image ${placeholderClass}"
                                data-gallery-image
                                style="${firstImageStyle}"
                                role="img"
                                aria-label="${name} photograph"
                            >

                                <div class="gallery-placeholder-content">

                                    <span class="gallery-placeholder-icon">
                                        <i class="fas fa-camera"></i>
                                    </span>

                                    <span class="gallery-placeholder-title">
                                        ${escapeHTML(firstImage.label || "Room photography")}
                                    </span>

                                    <span class="gallery-placeholder-caption">
                                        PHOTOGRAPHY COMING SOON
                                    </span>

                                </div>

                            </div>

                            <span class="room-category">
                                ${category}
                            </span>

                            <button
                                type="button"
                                class="gallery-arrow gallery-prev"
                                data-gallery-prev
                                aria-label="Previous photograph"
                            >
                                <i class="fas fa-chevron-left"></i>
                            </button>

                            <button
                                type="button"
                                class="gallery-arrow gallery-next"
                                data-gallery-next
                                aria-label="Next photograph"
                            >
                                <i class="fas fa-chevron-right"></i>
                            </button>

                            <span class="gallery-counter" data-gallery-counter>
                                01 / ${String(images.length).padStart(2, "0")}
                            </span>

                            <div class="gallery-indicators">

                                ${images.map((image, imageIndex) => `
                                    <button
                                        type="button"
                                        class="gallery-dot ${imageIndex === 0 ? "active" : ""}"
                                        data-gallery-dot="${imageIndex}"
                                        aria-label="View photograph ${imageIndex + 1}"
                                        aria-pressed="${imageIndex === 0}"
                                    ></button>
                                `).join("")}

                            </div>

                        </div>


                        <!-- ROOM INFORMATION -->

                        <div class="room-content">

                            <div class="room-heading">

                                <div>
                                    <span class="room-capacity">
                                        <i class="fas fa-user-friends"></i>
                                        ${capacity}
                                    </span>

                                    <h3>${name}</h3>
                                </div>

                            </div>

                            <p class="room-description">
                                ${description}
                            </p>

                            ${price}


                            <!-- ROOM AMENITIES -->

                            <button
                                type="button"
                                class="room-details-toggle"
                                data-room-details-toggle
                                aria-expanded="false"
                            >

                                <span>
                                    Explore room amenities
                                </span>

                                <i class="fas fa-plus"></i>

                            </button>

                            <div class="room-amenities" data-room-amenities hidden>

                                <h4>Room features</h4>

                                <ul>
                                    ${amenities.map(amenity => `
                                        <li>
                                            <i class="fas fa-check"></i>
                                            ${escapeHTML(amenity)}
                                        </li>
                                    `).join("")}
                                </ul>

                            </div>


                            <!-- RESERVATION LINK -->

                            <a
                                href="${bookingLink}"
                                class="room-booking-link"
                            >
                                Enquire About Room
                                <i class="fas fa-arrow-right"></i>
                            </a>

                        </div>

                    </article>
                `;

            }
        ).join("");


        // ======================================
        // ACCOMMODATION GALLERY INTERACTIONS
        // ======================================

        accommodation.addEventListener("click", event => {

            const card = event.target.closest(".room-card");

            if (!card) return;

            const roomIndex = Number(card.dataset.roomIndex);
            const room = data.accommodation[roomIndex];

            if (!room) return;

            const images = Array.isArray(room.images) &&
                           room.images.length
                ? room.images
                : [
                    {
                        label: "Room photographs coming soon",
                        placeholder: true
                    }
                ];


            // PREVIOUS / NEXT / DOT CONTROLS

            const galleryControl = event.target.closest(
                "[data-gallery-prev], [data-gallery-next], [data-gallery-dot]"
            );

            if (galleryControl) {

                const imageElement = card.querySelector(
                    "[data-gallery-image]"
                );

                const counter = card.querySelector(
                    "[data-gallery-counter]"
                );

                const dots = card.querySelectorAll(
                    "[data-gallery-dot]"
                );

                let currentIndex = Number(
                    card.dataset.currentImage || 0
                );

                if (galleryControl.hasAttribute("data-gallery-prev")) {
                    currentIndex =
                        (currentIndex - 1 + images.length) % images.length;
                }

                else if (galleryControl.hasAttribute("data-gallery-next")) {
                    currentIndex =
                        (currentIndex + 1) % images.length;
                }

                else {
                    currentIndex = Number(
                        galleryControl.dataset.galleryDot
                    );
                }

                const selectedImage = images[currentIndex];

                card.dataset.currentImage = currentIndex;

                imageElement.style.backgroundImage =
                    selectedImage.src && !selectedImage.placeholder
                        ? `url("${selectedImage.src}")`
                        : "none";

                imageElement.classList.toggle(
                    "gallery-placeholder",
                    selectedImage.placeholder || !selectedImage.src
                );

                imageElement.setAttribute(
                    "aria-label",
                    `${room.name}: ${selectedImage.label}`
                );

                const placeholderTitle = imageElement.querySelector(
                    ".gallery-placeholder-title"
                );

                if (placeholderTitle) {
                    placeholderTitle.textContent =
                        selectedImage.label || "Room photograph";
                }

                counter.textContent =
                    `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

                dots.forEach((dot, index) => {

                    const active = index === currentIndex;

                    dot.classList.toggle("active", active);
                    dot.setAttribute("aria-pressed", String(active));

                });

                return;
            }


            // EXPAND / COLLAPSE ROOM AMENITIES

            const detailsButton = event.target.closest(
                "[data-room-details-toggle]"
            );

            if (detailsButton) {

                const amenities = card.querySelector(
                    "[data-room-amenities]"
                );

                const expanded =
                    detailsButton.getAttribute("aria-expanded") === "true";

                detailsButton.setAttribute(
                    "aria-expanded",
                    String(!expanded)
                );

                amenities.hidden = expanded;

                detailsButton.querySelector("span").textContent =
                    expanded
                        ? "Explore room amenities"
                        : "Hide room amenities";

                detailsButton.querySelector("i").className =
                    expanded
                        ? "fas fa-plus"
                        : "fas fa-minus";

            }

        });

    }


    // ==========================================
    // 09. EVENT HALLS
    // ==========================================

    const halls = document.getElementById("halls-grid");

    if (data && halls && Array.isArray(data.halls)) {

        halls.innerHTML = data.halls.map(item => {

            const image = escapeHTML(item.image);
            const name = escapeHTML(item.name);
            const description = escapeHTML(item.description);

            const bookingLink = escapeHTML(
                item.bookingLink ||
                `reservations.html?hall=${encodeURIComponent(item.name)}`
            );

            return `
                <article class="content-card hall-card">

                    <div
                        class="card-image"
                        style="background-image: url('${image}')"
                        role="img"
                        aria-label="${name}"
                    ></div>

                    <div class="card-body">

                        <span class="card-kicker">
                            FUNCTION VENUE
                        </span>

                        <h3>${name}</h3>

                        <p>${description}</p>

                        <div class="card-price">
                            Enquire for availability
                        </div>

                        <a
                            href="${bookingLink}"
                            class="hall-booking-link"
                        >
                            Enquire About This Hall
                            <i class="fas fa-arrow-right"></i>
                        </a>

                    </div>

                </article>
            `;

        }).join("");

    }


    // ==========================================
    // 10. CATERING
    // ==========================================

    const catering = document.getElementById("catering-grid");

    if (data && catering && Array.isArray(data.catering)) {

        catering.innerHTML = data.catering.map(item => {

            let priceText;

            if (item.name === "Braai Meal") {
                priceText = "Choose your option";
            }

            else if (
                item.price !== null &&
                item.price !== undefined
            ) {
                priceText =
                    `${money(item.price)} <small>${escapeHTML(item.unit)}</small>`;
            }

            else {
                priceText = money(item.price);
            }

            return makeCard(item, "CATERING", priceText);

        }).join("");


        // BRAAI PRICE OPTIONS

        if (
            Array.isArray(data.braaiPrices) &&
            data.braaiPrices.length
        ) {

            const existingBand = document.querySelector(
                ".price-band[data-braai-prices]"
            );

            if (existingBand) existingBand.remove();

            const braai = document.createElement("div");

            braai.className = "price-band";
            braai.dataset.braaiPrices = "true";

            braai.innerHTML = `

                <div>

                    <p class="eyebrow">
                        BRAAI OPTIONS
                    </p>

                    <h3>
                        Choose your meat selection
                    </h3>

                </div>

                <div class="price-list">

                    ${data.braaiPrices.map(item => `

                        <p>
                            <span>${escapeHTML(item.label)}</span>
                            <strong>${money(item.price)}</strong>
                        </p>

                    `).join("")}

                </div>

            `;

            catering.insertAdjacentElement("afterend", braai);

        }

    }


    // ==========================================
    // 11. RESERVATION PAGE
    // ==========================================

    const bookingType = document.getElementById("booking-type");

    if (bookingType) {

        const params = new URLSearchParams(
            window.location.search
        );

        if (params.get("type") === "day-visit") {
            bookingType.value = "Day visit";
        }

    }


    // ==========================================
    // 12. IMAGE FALLBACKS
    // ==========================================

    document.querySelectorAll(".card-image").forEach(element => {

        const background = element.style.backgroundImage;

        if (!background || background === "none") {
            element.classList.add("image-unavailable");
        }

    });


    // ==========================================
    // 13. INITIALISE SCROLL ANIMATIONS
    // ==========================================

    observeReveals();


    // ==========================================
    // 14. MAGNETIC BUTTON ENGINE
    // ==========================================

    const magneticButtons = document.querySelectorAll(`
        .nav-cta,
        .hero-content a,
        .content-card a,
        .room-card a,
        .price-band a,
        .day-info a,
        .contact-section a,
        button[type="submit"]
    `);

    const isTouchDevice =
        window.matchMedia("(hover: none)").matches;

    if (!isTouchDevice && !reduceMotion) {

        magneticButtons.forEach(button => {

            button.addEventListener("pointermove", event => {

                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;

                const strength = 0.18;

                button.style.translate =
                    `${x * strength}px ${y * strength}px`;

            });

            button.addEventListener("pointerleave", () => {
                button.style.translate = "0px 0px";
            });

        });

    }


    // ==========================================
    // 15. RESERVATION FORM NOTE
    // ==========================================

    // WhatsApp reservation submission remains
    // managed by reservations.html.
    //
    // No duplicate submission listeners are added.

});