"use strict";

/* =========================================
   CYBERSEC — NAVIGATION & SCROLL EFFECTS
   ========================================= */

document.documentElement.classList.add("js-ready");


/* MOBILE NAVIGATION */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationItems = document.querySelectorAll(".nav-links a");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.classList.toggle("open");

        navLinks.classList.toggle("open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navigationItems.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    document.addEventListener("click", (event) => {
        const clickedInsideNavigation =
            navLinks.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInsideNavigation) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });
}


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
}


/* ACTIVE NAVIGATION LINK */

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const activeId = entry.target.id;

                navigationItems.forEach((link) => {
                    const isActive =
                        link.getAttribute("href") === `#${activeId}`;

                    link.classList.toggle("active", isActive);
                });
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });
}

// Initialize Lucide icons
if (window.lucide) {
    lucide.createIcons();
    } else {
    console.error("Lucide library failed to load.");
}


// FEEDBACK FORM SUBMISSION

const feedbackForm = document.querySelector(".feedback-form");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = feedbackForm.querySelector(
            'button[type="submit"]'
        );

        const statusMessage = document.getElementById("feedback-status");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        statusMessage.textContent = "Transmitting feedback...";
        statusMessage.style.color = "var(--muted)";

        try {
            const response = await fetch(feedbackForm.action, {
                method: "POST",
                body: new FormData(feedbackForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                feedbackForm.reset();

                statusMessage.textContent =
                    "✓ Feedback received successfully. Thank you!";

                statusMessage.style.color = "var(--emerald)";
            } else {
                throw new Error("Submission failed");
            }

        } catch (error) {
            statusMessage.textContent =
                "Submission failed. Please try again.";

            statusMessage.style.color = "#ff6b6b";
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML =
                'Submit Feedback <i data-lucide="send"></i>';

            if (window.lucide) {
                lucide.createIcons();
            }
        }
    });
}
