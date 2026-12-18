
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // MENU TOGGLE
    // ==============================

    const menuToggle = document.getElementById("rsh-menu-toggle");
    const mobileMenu = document.getElementById("rsh-mobile-menu");

    function closeMobileMenu() {
        mobileMenu.classList.remove("show");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = mobileMenu.classList.toggle("show");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

    // Close menu when clicking navigation links

    document.querySelectorAll(".rsh-mobile-link").forEach(link => {

        link.addEventListener("click", function () {
            closeMobileMenu();
        });

    });

    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !menuToggle.contains(event.target) &&
            !mobileMenu.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });

    // Close menu using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });


    // ==============================
    // DARK MODE
    // ==============================

    const darkButtons = [
        document.getElementById("rsh-dark-toggle"),
        document.getElementById("rsh-mobile-dark")
    ];

    const htmlElement = document.documentElement;

    function updateDarkMode() {

        const isDark = htmlElement.classList.contains("dark-mode");

        darkButtons.forEach(button => {

            if (!button) return;

            button.innerHTML = isDark
                ? '<i class="fas fa-sun"></i>' +
                (button.classList.contains("rsh-mobile-mode-btn") ? ' Light Mode' : '')
                : '<i class="fas fa-moon"></i>' +
                (button.classList.contains("rsh-mobile-mode-btn") ? ' Dark Mode' : '');

            button.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

        });

    }

    // Load saved theme

    const savedTheme = localStorage.getItem("rsh-theme");

    if (savedTheme === "dark") {
        htmlElement.classList.add("dark-mode");
    }

    updateDarkMode();

    // Dark mode button click

    darkButtons.forEach(button => {

        if (!button) return;

        button.addEventListener("click", function () {

            htmlElement.classList.toggle("dark-mode");

            const isDark = htmlElement.classList.contains("dark-mode");

            localStorage.setItem(
                "rsh-theme",
                isDark ? "dark" : "light"
            );

            updateDarkMode();

        });

    });


    // ==============================
    // RTL MODE
    // ==============================

    const rtlButtons = [
        document.getElementById("rsh-rtl-toggle"),
        document.getElementById("rsh-mobile-rtl")
    ];

    function updateRTLMode() {

        const isRTL = htmlElement.getAttribute("dir") === "rtl";

        rtlButtons.forEach(button => {

            if (!button) return;

            button.innerHTML = isRTL
                ? '<i class="fas fa-right-left"></i>' +
                (button.classList.contains("rsh-mobile-mode-btn") ? ' LTR Mode' : '')
                : '<i class="fas fa-right-left"></i>' +
                (button.classList.contains("rsh-mobile-mode-btn") ? ' RTL Mode' : '');

            button.setAttribute(
                "aria-label",
                isRTL ? "Switch to LTR mode" : "Switch to RTL mode"
            );

        });

    }

    // Load saved direction

    const savedDirection = localStorage.getItem("rsh-direction");

    if (savedDirection === "rtl") {
        htmlElement.setAttribute("dir", "rtl");
    } else {
        htmlElement.setAttribute("dir", "ltr");
    }

    updateRTLMode();

    // RTL button click

    rtlButtons.forEach(button => {

        if (!button) return;

        button.addEventListener("click", function () {

            const isRTL = htmlElement.getAttribute("dir") !== "rtl";

            htmlElement.setAttribute(
                "dir",
                isRTL ? "rtl" : "ltr"
            );

            localStorage.setItem(
                "rsh-direction",
                isRTL ? "rtl" : "ltr"
            );

            updateRTLMode();

        });

    });


    // ==============================
    // RESPONSIVE MENU RESET
    // ==============================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1100) {
            closeMobileMenu();
        }

    });

});


/* CUSTOMER REVIEWS: circular three-card carousel */
document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".rsh-reviews-section");
    if (!section || section.dataset.sliderInitialized) return;
    section.dataset.sliderInitialized = "true";
    const reviews = [
        { name: "Divya S.", location: "Chennai", text: "More authentic collections and great excellent service. The saree was exactly like as shown in the image!", portrait: "images/review-customer-1.jpg", profile: "images/review-profile-1.jpg" },
        { name: "Meena R.", location: "Coimbatore", text: "The saree quality is absolutely nice! The fabric, finish and experience were beyond my expectations.", portrait: "images/review-customer-2.jpg", profile: "images/review-profile-2.jpg" },
        { name: "Kani M.", location: "Erode", text: "A wonderful shopping experience! Great quality, beautiful designs and timely delivery.", portrait: "images/review-customer-3.jpg", profile: "images/review-profile-3.jpg" }
    ];
    const cards = [...section.querySelectorAll(".rsh-review-card")];
    const dots = [...section.querySelectorAll(".rsh-review-dot")];
    if (cards.length !== 3 || dots.length !== reviews.length) return;
    const positions = { left: ["-17%", "34%"], center: ["18.5%", "63%"], right: ["83%", "34%"] };
    const stars = '<i class="fas fa-star" aria-hidden="true"></i>'.repeat(5);
    function populate(card, reviewIndex) {
        const r = reviews[reviewIndex];
        card.dataset.reviewIndex = reviewIndex;
        card.innerHTML = `<div class="rsh-review-portrait"><img src="${r.portrait}" alt="${r.name} portrait"></div><div class="rsh-review-content"><div class="rsh-review-quote" aria-hidden="true">&ldquo;</div><p class="rsh-review-text">${r.text}</p><div class="rsh-review-stars" aria-label="5 out of 5 stars">${stars}</div><div class="rsh-review-author"><span class="rsh-review-author-line" aria-hidden="true"></span><img class="rsh-review-profile" src="${r.profile}" alt="${r.name} profile photo"><div><h3>${r.name}</h3><span>${r.location}</span></div></div></div>`;
    }
    function position(card, role) {
        card.dataset.position = role;
        card.setAttribute("aria-current", role === "center" ? "true" : "false");
        card.style.left = positions[role][0];
        card.style.width = positions[role][1];
        card.style.zIndex = role === "center" ? "3" : "1";
    }
    cards.forEach((card, i) => populate(card, i));
    cards.forEach((card, i) => position(card, ["left", "center", "right"][i]));
    let timer = null, busy = false, queuedSteps = [];
    const duration = 720;
    function updateDots() {
        const center = cards.find(card => card.dataset.position === "center");
        const active = Number(center.dataset.reviewIndex);
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === active);
            dot.setAttribute("aria-current", i === active ? "true" : "false");
        });
    }
    function stopTimer() { if (timer !== null) { clearInterval(timer); timer = null; } }
    function startTimer() {
        stopTimer();
        if (!document.hidden && !section.matches(":hover") && !busy && queuedSteps.length === 0) {
            timer = setInterval(() => slide(document.documentElement.getAttribute("dir") === "rtl" ? -1 : 1), 4000);
        }
    }
    function slide(dataStep) {
        if (busy) return;
        stopTimer(); busy = true;
        const forward = dataStep > 0;
        const oldLeft = cards.find(card => card.dataset.position === "left");
        const oldCenter = cards.find(card => card.dataset.position === "center");
        const oldRight = cards.find(card => card.dataset.position === "right");
        const target = forward
            ? [[oldLeft, "right"], [oldCenter, "left"], [oldRight, "center"]]
            : [[oldLeft, "center"], [oldCenter, "right"], [oldRight, "left"]];
        target.forEach(([card, role]) => position(card, role));
        window.setTimeout(() => {
            updateDots(); busy = false;
            if (queuedSteps.length) {
                const next = queuedSteps.shift();
                window.setTimeout(() => slide(next), 35);
            } else startTimer();
        }, duration);
    }
    dots.forEach((dot, targetIndex) => dot.addEventListener("click", () => {
        stopTimer(); queuedSteps = [];
        const center = cards.find(card => card.dataset.position === "center");
        const current = Number(center.dataset.reviewIndex);
        const forwardCount = (targetIndex - current + reviews.length) % reviews.length;
        if (!forwardCount) { startTimer(); return; }
        const backwardCount = reviews.length - forwardCount;
        const useForward = forwardCount <= backwardCount;
        const dataStep = useForward ? 1 : -1;
        const count = Math.min(forwardCount, backwardCount);
        for (let n = 1; n < count; n++) queuedSteps.push(dataStep);
        slide(dataStep);
    }));
    section.addEventListener("mouseenter", stopTimer);
    section.addEventListener("mouseleave", startTimer);
    document.addEventListener("visibilitychange", () => document.hidden ? stopTimer() : startTimer());
    updateDots(); startTimer();
});


/* =========================================
   ROYAL SAREE HOUSE
   HOME 2 - TWO SLIDE AUTOMATIC CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       SELECT HERO ELEMENTS
    ===================================== */

    const hero = document.querySelector(".rsh-home2-hero");

    if (!hero) return;

    // Prevent duplicate initialization

    if (hero.dataset.sliderReady === "true") return;

    hero.dataset.sliderReady = "true";


    const slides = Array.from(
        hero.querySelectorAll(".rsh-home2-slide")
    );

    const indicators = Array.from(
        hero.querySelectorAll(".rsh-home2-slider-indicators button")
    );


    // Check slide count

    if (slides.length !== 2 || indicators.length !== 2) {
        return;
    }


    /* =====================================
       SLIDER SETTINGS
    ===================================== */

    let currentSlide = 0;

    let slideTimer = null;

    const slideInterval = 6000;


    /* =====================================
       SHOW SELECTED SLIDE
    ===================================== */

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;


        // Update slides

        slides.forEach(function (slide, slideIndex) {

            const isActive = slideIndex === currentSlide;

            slide.classList.toggle("active", isActive);

            slide.setAttribute(
                "aria-hidden",
                isActive ? "false" : "true"
            );


            // Prevent keyboard access to hidden slide links

            slide.querySelectorAll("a, button").forEach(
                function (element) {

                    if (isActive) {

                        element.removeAttribute("tabindex");

                    } else {

                        element.setAttribute("tabindex", "-1");

                    }

                }
            );

        });


        // Update indicators

        indicators.forEach(function (indicator, indicatorIndex) {

            const isActive = indicatorIndex === currentSlide;

            indicator.classList.toggle("active", isActive);

            indicator.setAttribute(
                "aria-current",
                isActive ? "true" : "false"
            );

        });

    }


    /* =====================================
       STOP AUTOMATIC SLIDER
    ===================================== */

    function stopSlider() {

        if (slideTimer !== null) {

            clearInterval(slideTimer);

            slideTimer = null;

        }

    }


    /* =====================================
       START AUTOMATIC SLIDER
    ===================================== */

    function startSlider() {

        stopSlider();


        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


        if (
            document.hidden ||
            hero.matches(":hover") ||
            hero.contains(document.activeElement) ||
            reducedMotion
        ) {

            return;

        }


        slideTimer = setInterval(function () {

            showSlide(currentSlide + 1);

        }, slideInterval);

    }


    /* =====================================
       MANUAL INDICATOR CLICK
    ===================================== */

    indicators.forEach(function (indicator, index) {

        indicator.addEventListener("click", function () {

            showSlide(index);

            // Restart the 6-second timer

            startSlider();

        });

    });


    /* =====================================
       PAUSE WHEN MOUSE ENTERS
    ===================================== */

    hero.addEventListener("mouseenter", function () {

        stopSlider();

    });


    /* =====================================
       RESUME WHEN MOUSE LEAVES
    ===================================== */

    hero.addEventListener("mouseleave", function () {

        startSlider();

    });


    /* =====================================
       PAUSE WHEN KEYBOARD FOCUSES HERO
    ===================================== */

    hero.addEventListener("focusin", function () {

        stopSlider();

    });


    hero.addEventListener("focusout", function (event) {

        if (!hero.contains(event.relatedTarget)) {

            startSlider();

        }

    });


    /* =====================================
       PAGE VISIBILITY
    ===================================== */

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            stopSlider();

        } else {

            startSlider();

        }

    });


    /* =====================================
       INITIALIZE SLIDER
    ===================================== */

    showSlide(0);

    startSlider();

});


/* =========================================
   HOME 2 - NEW ARRIVALS
   CAROUSEL & WISHLIST
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".rsh-h2-arrivals");

    if (!section) return;

    const track = section.querySelector(".rsh-h2-arrivals-track");
    const prevButton = section.querySelector(".rsh-h2-arrivals-prev");
    const nextButton = section.querySelector(".rsh-h2-arrivals-next");
    const dots = Array.from(
        section.querySelectorAll(".rsh-h2-arrivals-dot")
    );

    if (!track || !prevButton || !nextButton || !dots.length) return;

    let isAnimating = false;
    let arrangement = 0;

    const getStep = function () {

        const firstCard = track.querySelector(".rsh-h2-arrival-card");

        if (!firstCard) return 0;

        const cardWidth = firstCard.getBoundingClientRect().width;
        const trackStyle = window.getComputedStyle(track);
        const gap = parseFloat(trackStyle.columnGap) || 0;

        return cardWidth + gap;

    };


    /* UPDATE PAGINATION */

    function updateDots() {

        dots.forEach(function (dot, index) {

            const active = index === arrangement;

            dot.classList.toggle("active", active);

            if (active) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }

        });

    }


    /* MOVE TO NEXT ARRANGEMENT */

    function moveNext() {

        if (isAnimating) return;

        const step = getStep();

        if (!step) return;

        isAnimating = true;

        track.style.transition = "transform 0.45s ease";
        track.style.transform = "translateX(-" + step + "px)";

        function finishNext() {

            track.removeEventListener("transitionend", finishNext);

            track.appendChild(track.firstElementChild);

            track.style.transition = "none";
            track.style.transform = "translateX(0)";

            arrangement = (arrangement + 1) % dots.length;
            updateDots();

            requestAnimationFrame(function () {
                requestAnimationFrame(function () {
                    track.style.transition = "";
                    isAnimating = false;
                });
            });

        }

        track.addEventListener("transitionend", finishNext);

    }


    /* MOVE TO PREVIOUS ARRANGEMENT */

    function movePrevious() {

        if (isAnimating) return;

        const step = getStep();

        if (!step) return;

        isAnimating = true;

        track.style.transition = "none";

        track.prepend(track.lastElementChild);

        track.style.transform = "translateX(-" + step + "px)";

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                track.style.transition = "transform 0.45s ease";
                track.style.transform = "translateX(0)";

            });

        });

        function finishPrevious() {

            track.removeEventListener("transitionend", finishPrevious);

            arrangement = (arrangement - 1 + dots.length) % dots.length;
            updateDots();

            track.style.transition = "";
            isAnimating = false;

        }

        track.addEventListener("transitionend", finishPrevious);

    }


    /* ARROW EVENTS */

    nextButton.addEventListener("click", moveNext);

    prevButton.addEventListener("click", movePrevious);


    /* PAGINATION EVENTS */

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            if (isAnimating || index === arrangement) return;

            let nextSteps = (index - arrangement + dots.length) % dots.length;
            let previousSteps = (arrangement - index + dots.length) % dots.length;

            const useNext = nextSteps <= previousSteps;
            const steps = useNext ? nextSteps : previousSteps;

            let currentStep = 0;

            function moveToTarget() {

                if (currentStep >= steps) return;

                if (useNext) {
                    moveNext();
                } else {
                    movePrevious();
                }

                currentStep++;

                const waitForAnimation = function () {

                    if (isAnimating) {
                        requestAnimationFrame(waitForAnimation);
                    } else {
                        moveToTarget();
                    }

                };

                requestAnimationFrame(waitForAnimation);

            }

            moveToTarget();

        });

    });


    /* WISHLIST TOGGLE */

    const wishlistButtons = section.querySelectorAll(
        ".rsh-h2-arrival-wishlist"
    );

    wishlistButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selected =
                button.getAttribute("aria-pressed") === "true";

            const newState = !selected;

            button.setAttribute(
                "aria-pressed",
                String(newState)
            );

            const icon = button.querySelector("i");

            if (icon) {
                icon.classList.toggle("far", !newState);
                icon.classList.toggle("fas", newState);
            }

        });

    });


    /* INITIAL STATE */

    updateDots();

});


/* =========================================
   EXPLORE COLLECTION FILTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(
        ".rsh-explore-filter"
    );

    const collectionCards = document.querySelectorAll(
        ".rsh-explore-card"
    );

    const countText = document.getElementById(
        "rshExploreCount"
    );

    const emptyMessage = document.getElementById(
        "rshExploreEmpty"
    );

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            let visibleCount = 0;

            collectionCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory;

                card.classList.toggle(
                    "rsh-filter-hidden",
                    !shouldShow
                );

                if (shouldShow) {
                    visibleCount++;
                }

            });

            countText.textContent =
                "Showing " + visibleCount + " Collections";

            emptyMessage.classList.toggle(
                "show",
                visibleCount === 0
            );

        });

    });

});


/* =========================================
   BRIDAL SECTION 2 - COLLECTION FILTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const bridalSection = document.querySelector(".rsh-bridal-catalog");

    if (!bridalSection) return;

    const filterButtons = bridalSection.querySelectorAll(
        ".rsh-bridal-catalog-filter"
    );

    const bridalCards = bridalSection.querySelectorAll(
        ".rsh-bridal-catalog-card"
    );

    const countElement = bridalSection.querySelector(
        "#rshBridalCatalogCount"
    );

    const emptyMessage = bridalSection.querySelector(
        ".rsh-bridal-catalog-empty"
    );

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedFilter = this.dataset.filter;
            let visibleCount = 0;

            // UPDATE ACTIVE BUTTON
            filterButtons.forEach(function (filterButton) {

                const isActive = filterButton === button;

                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute(
                    "aria-pressed",
                    isActive ? "true" : "false"
                );

            });


            // FILTER COLLECTION CARDS
            bridalCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    cardCategory === selectedFilter;

                card.classList.toggle(
                    "rsh-bridal-catalog-hidden",
                    !shouldShow
                );

                if (shouldShow) {
                    visibleCount++;
                }

            });


            // UPDATE COLLECTION COUNT
            countElement.textContent = visibleCount;

            // EMPTY MESSAGE
            emptyMessage.hidden = visibleCount !== 0;

        });

    });

});


/* =========================================
   BRIDAL SECTION 3 - STYLE FINDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const finder = document.querySelector(".rsh-bridal-finder");

    if (!finder) return;

    const steps = finder.querySelectorAll(".rsh-bridal-finder-step");
    const options = finder.querySelectorAll(
        ".rsh-bridal-finder-option, .rsh-bridal-finder-colour, .rsh-bridal-finder-occasion"
    );

    const backButton = finder.querySelector("#rshBridalBack");
    const nextButton = finder.querySelector("#rshBridalNext");
    const submitButton = finder.querySelector("#rshBridalSubmit");
    const resetButton = finder.querySelector("#rshBridalReset");

    const stepCount = finder.querySelector("#rshBridalStepCount");
    const progress = finder.querySelector("#rshBridalProgress");

    const results = finder.querySelector("#rshBridalResults");
    const resultSummary = finder.querySelector("#rshBridalResultSummary");
    const resultCards = finder.querySelector("#rshBridalResultCards");
    const navigation = finder.querySelector(".rsh-bridal-finder-navigation");

    let currentStep = 1;

    const selections = {
        style: "",
        colour: "",
        occasion: ""
    };


    // RECOMMENDATION DATA
    const bridalRecommendations = {

        traditional: [
            {
                title: "Kanchipuram Bridal Sarees",
                description: "Traditional silk elegance for a timeless bridal look.",
                type: "kanchipuram"
            },
            {
                title: "Temple Wedding Sarees",
                description: "Explore traditional-inspired sarees for meaningful ceremonies.",
                type: "temple"
            }
        ],

        royal: [
            {
                title: "Banarasi Bridal Sarees",
                description: "Discover rich heritage-inspired bridal designs.",
                type: "banarasi"
            },
            {
                title: "Kanchipuram Bridal Sarees",
                description: "Explore beautiful traditional silk wedding styles.",
                type: "kanchipuram"
            }
        ],

        minimal: [
            {
                title: "Soft Silk Bridal Styles",
                description: "Graceful drapes for a subtle and elegant look.",
                type: "soft-silk"
            },
            {
                title: "Reception Sarees",
                description: "Explore refined styles for your special celebration.",
                type: "reception"
            }
        ],

        contemporary: [
            {
                title: "Designer Bridal Sarees",
                description: "Discover modern designs with graceful detailing.",
                type: "designer"
            },
            {
                title: "Reception Sarees",
                description: "Find contemporary styles for your reception look.",
                type: "reception"
            }
        ]

    };


    // UPDATE STEP DISPLAY
    function updateStep() {

        steps.forEach(function (step) {
            step.classList.toggle(
                "active",
                Number(step.dataset.step) === currentStep
            );
        });

        stepCount.textContent = `STEP ${currentStep} OF 3`;

        progress.style.width = `${(currentStep / 3) * 100}%`;

        backButton.disabled = currentStep === 1;

        nextButton.hidden = currentStep === 3;
        submitButton.hidden = currentStep !== 3;

        updateNavigationState();
    }


    // CHECK CURRENT STEP SELECTION
    function updateNavigationState() {

        const activeGroup = {
            1: "style",
            2: "colour",
            3: "occasion"
        }[currentStep];

        const isSelected = Boolean(selections[activeGroup]);

        if (currentStep < 3) {
            nextButton.disabled = !isSelected;
        } else {
            submitButton.disabled = !isSelected;
        }
    }


    // SELECT OPTIONS
    options.forEach(function (option) {

        option.addEventListener("click", function () {

            const group = this.dataset.group;
            const value = this.dataset.value;

            selections[group] = value;

            // Remove previous selection in the same group
            options.forEach(function (item) {

                if (item.dataset.group === group) {
                    item.classList.remove("selected");
                }

            });

            this.classList.add("selected");

            updateNavigationState();

        });

    });


    // NEXT BUTTON
    nextButton.addEventListener("click", function () {

        if (!selections[{
            1: "style",
            2: "colour"
        }[currentStep]]) return;

        if (currentStep < 3) {
            currentStep++;
            updateStep();
        }

    });


    // BACK BUTTON
    backButton.addEventListener("click", function () {

        if (currentStep > 1) {
            currentStep--;
            updateStep();
        }

    });


    // SHOW MATCHES
    submitButton.addEventListener("click", function () {

        if (!selections.style ||
            !selections.colour ||
            !selections.occasion) {
            return;
        }

        const matches = bridalRecommendations[selections.style];

        const colourName = selections.colour.charAt(0).toUpperCase()
            + selections.colour.slice(1);

        const occasionName = selections.occasion.charAt(0).toUpperCase()
            + selections.occasion.slice(1);

        resultSummary.textContent =
            `Your ${colourName} colour preference for your ${occasionName} celebration has been selected. Here are some styles to explore based on your bridal look.`;


        // BUILD RESULT CARDS
        resultCards.innerHTML = matches.map(function (item, index) {

            return `
                <article class="rsh-bridal-finder-result-card">

                    <span>BRIDAL MATCH 0${index + 1}</span>

                    <h4>${item.title}</h4>

                    <p>${item.description}</p>

                    <a href="collection.html?type=${item.type}">
                        Explore Collection
                        <i class="fas fa-arrow-right"></i>
                    </a>

                </article>
            `;

        }).join("");


        navigation.hidden = true;
        results.hidden = false;

        results.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });


    // RESET FINDER
    resetButton.addEventListener("click", function () {

        selections.style = "";
        selections.colour = "";
        selections.occasion = "";

        options.forEach(function (option) {
            option.classList.remove("selected");
        });

        resultCards.innerHTML = "";

        results.hidden = true;
        navigation.hidden = false;

        currentStep = 1;

        updateStep();

        finder.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // INITIAL STATE
    updateStep();

});

/* =========================================
   BRIDAL COLOUR GUIDE - INTERACTION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const colourOptions = document.querySelectorAll(
        ".rsh-bridal-colour-option"
    );

    const previewImage = document.getElementById(
        "rshBridalColourImage"
    );

    const previewNumber = document.getElementById(
        "rshBridalColourNumber"
    );

    const imageTitle = document.getElementById(
        "rshBridalColourImageTitle"
    );

    const colourTitle = document.getElementById(
        "rshBridalColourTitle"
    );

    const colourDescription = document.getElementById(
        "rshBridalColourDescription"
    );

    const colourTip = document.getElementById(
        "rshBridalColourTip"
    );


    const bridalColourData = {

        red: {
            number: "01 / 09",
            name: "Classic Red",
            image: "images/bridal-colour-red.jpg",
            alt: "Bride wearing a classic red bridal saree",
            title: "The Beauty of Classic Red",
            description:
                "A timeless bridal favourite that celebrates tradition, love and the richness of Indian wedding ceremonies.",
            tip:
                "Pair with traditional zari work, classic temple jewellery and a beautifully draped pallu."
        },

        maroon: {
            number: "02 / 09",
            name: "Royal Maroon",
            image: "images/bridal-colour-maroon.jpg",
            alt: "Bride wearing a royal maroon bridal saree",
            title: "The Charm of Royal Maroon",
            description:
                "Deep and graceful, maroon brings a regal character to bridal celebrations with its rich and sophisticated appeal.",
            tip:
                "Choose detailed silk weaving, traditional jewellery and an elegant bridal blouse design."
        },

        green: {
            number: "03 / 09",
            name: "Traditional Green",
            image: "images/bridal-colour-green.jpg",
            alt: "Bride wearing a traditional green bridal saree",
            title: "The Grace of Traditional Green",
            description:
                "A beautiful choice for brides who love heritage-inspired styling and the timeless beauty of traditional silk sarees.",
            tip:
                "Explore intricate zari borders, traditional motifs and statement temple jewellery."
        },

        pink: {
            number: "04 / 09",
            name: "Soft Pink",
            image: "images/bridal-colour-pink.jpg",
            alt: "Bride wearing a soft pink bridal saree",
            title: "The Romance of Soft Pink",
            description:
                "Soft and graceful, pink creates a delicate bridal look that feels elegant, expressive and beautifully contemporary.",
            tip:
                "Look for delicate embroidery, refined borders and subtle traditional accessories."
        },

        ivory: {
            number: "05 / 09",
            name: "Elegant Ivory",
            image: "images/bridal-colour-ivory.jpg",
            alt: "Bride wearing an elegant ivory bridal saree",
            title: "The Sophistication of Ivory",
            description:
                "Understated and refined, ivory offers a graceful alternative for brides who appreciate minimal and timeless elegance.",
            tip:
                "Choose rich woven details, statement jewellery and a beautifully finished blouse."
        },

        golden: {
            number: "06 / 09",
            name: "Golden Glow",
            image: "images/bridal-colour-golden.jpg",
            alt: "Bride wearing a golden bridal saree",
            title: "The Radiance of Golden",
            description:
                "Celebrate your wedding in a luminous look inspired by traditional craftsmanship and the beauty of rich silk.",
            tip:
                "Pair with detailed zari patterns, classic accessories and a structured traditional drape."
        },

        wine: {
            number: "07 / 09",
            name: "Velvet Wine",
            image: "images/bridal-colour-maroon.jpg",
            alt: "Bride wearing a deep wine-toned bridal saree",
            title: "The Drama of Velvet Wine",
            description:
                "A deep wine shade brings a bold, modern richness to evening ceremonies and grand celebrations.",
            tip:
                "Pair with antique gold jewellery, intricate zari and a softly contrasting blouse."
        },

        rose: {
            number: "08 / 09",
            name: "Blush Rose",
            image: "images/bridal-colour-pink.jpg",
            alt: "Bride wearing a blush rose bridal saree",
            title: "The Softness of Blush Rose",
            description:
                "A warm rose hue creates a romantic bridal palette with a gentle glow that suits day celebrations beautifully.",
            tip:
                "Style with delicate gold accents, fine embroidery and fresh floral details."
        },

        antique: {
            number: "09 / 09",
            name: "Antique Gold",
            image: "images/bridal-colour-golden.jpg",
            alt: "Bride wearing an antique gold bridal saree",
            title: "The Glow of Antique Gold",
            description:
                "Rich antique gold celebrates traditional craftsmanship with a luminous, heirloom-inspired finish.",
            tip:
                "Look for textured zari, heritage motifs and understated jewellery in warm tones."
        }

    };


    colourOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            const selectedColour = this.dataset.colour;
            const colour = bridalColourData[selectedColour];

            if (!colour) return;


            // UPDATE ACTIVE BUTTON

            colourOptions.forEach(function (item) {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            this.classList.add("active");
            this.setAttribute("aria-pressed", "true");


            // UPDATE PREVIEW

            previewImage.style.opacity = "0";

            setTimeout(function () {

                previewImage.src = colour.image;
                previewImage.alt = colour.alt;

                previewNumber.textContent = colour.number;
                imageTitle.textContent = colour.name;

                colourTitle.textContent = colour.title;
                colourDescription.textContent = colour.description;
                colourTip.textContent = colour.tip;

                previewImage.style.opacity = "1";

            }, 180);

        });

    });

});

/* =========================================
   BRIDAL LOOK - INTERACTIVE SELECTOR
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const lookItems = document.querySelectorAll(
        ".rsh-bridal-look-item"
    );

    const lookImage = document.getElementById(
        "rshBridalLookImage"
    );

    const lookNumber = document.getElementById(
        "rshBridalLookImageNumber"
    );

    const lookImageTitle = document.getElementById(
        "rshBridalLookImageTitle"
    );

    const lookTitle = document.getElementById(
        "rshBridalLookTitle"
    );

    const lookDescription = document.getElementById(
        "rshBridalLookDescription"
    );


    const bridalLooks = {

        blouse: {
            number: "01 / 04",
            name: "Blouse Designs",
            image: "images/bridal-look-blouse.jpg",
            alt: "Bridal blouse with intricate traditional detailing",
            title: "A Blouse That Completes Your Saree",
            description:
                "Make your bridal saree more special with thoughtfully designed blouse patterns. Explore traditional embroidery, elegant sleeve styles and beautifully detailed backs."
        },

        jewellery: {
            number: "02 / 04",
            name: "Bridal Jewellery",
            image: "images/bridal-look-jewellery.jpg",
            alt: "Traditional bridal jewellery styling",
            title: "Jewellery That Tells a Story",
            description:
                "Complete your wedding look with traditional jewellery pieces. Explore statement necklaces, earrings, bangles and elegant accessories that complement your bridal saree."
        },

        draping: {
            number: "03 / 04",
            name: "Draping Styles",
            image: "images/bridal-look-draping.jpg",
            alt: "Traditional Indian bridal saree draping style",
            title: "The Beauty of a Perfect Drape",
            description:
                "Discover traditional and contemporary draping inspirations that highlight your saree's beautiful borders, pleats and overall silhouette."
        },

        pallu: {
            number: "04 / 04",
            name: "Pallu & Zari Details",
            image: "images/bridal-look-pallu.jpg",
            alt: "Close-up of intricate bridal saree pallu and zari work",
            title: "Craftsmanship in Every Detail",
            description:
                "Celebrate the artistry of traditional weaving through rich pallu designs, intricate zari patterns and beautifully finished saree borders."
        }

    };


    lookItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const selectedLook = this.dataset.look;
            const look = bridalLooks[selectedLook];

            if (!look) return;


            // ACTIVE ITEM

            lookItems.forEach(function (button) {

                button.classList.remove("active");
                button.setAttribute("aria-pressed", "false");

            });

            this.classList.add("active");
            this.setAttribute("aria-pressed", "true");


            // UPDATE IMAGE

            lookImage.style.opacity = "0";

            setTimeout(function () {

                lookImage.src = look.image;
                lookImage.alt = look.alt;

                lookNumber.textContent = look.number;
                lookImageTitle.textContent = look.name;

                lookTitle.textContent = look.title;
                lookDescription.textContent = look.description;

                lookImage.style.opacity = "1";

            }, 180);

        });

    });

});

/* =========================================
   BRIDAL SHOPPING GUIDE ACCORDION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const accordionItems = document.querySelectorAll(
        ".rsh-shopping-guide-accordion"
    );

    accordionItems.forEach(function (item) {

        const question = item.querySelector(
            ".rsh-shopping-guide-question"
        );

        const icon = item.querySelector(
            ".rsh-shopping-guide-toggle i"
        );

        question.addEventListener("click", function () {

            const isAlreadyActive = item.classList.contains("active");


            // CLOSE ALL ITEMS

            accordionItems.forEach(function (accordion) {

                accordion.classList.remove("active");

                accordion.querySelector(
                    ".rsh-shopping-guide-question"
                ).setAttribute("aria-expanded", "false");

                accordion.querySelector(
                    ".rsh-shopping-guide-toggle i"
                ).className = "fas fa-plus";

            });


            // OPEN SELECTED ITEM

            if (!isAlreadyActive) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

                icon.className = "fas fa-minus";

            }

        });

    });

});
