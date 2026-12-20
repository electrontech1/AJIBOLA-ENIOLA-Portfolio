
"use strict";

const articleSearch = document.querySelector("#article-search");
const filterButtons = document.querySelectorAll(".filter-button");
const articleCards = document.querySelectorAll(".article-card");
const articleCount = document.querySelector("#article-count");
const emptyState = document.querySelector("#article-empty");

let activeFilter = "all";

function filterArticles() {
    const searchTerm = articleSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    articleCards.forEach((card) => {
        const category = card.dataset.category || "";
        const searchableText = card.textContent.toLowerCase();

        const matchesCategory =
            activeFilter === "all" || category === activeFilter;

        const matchesSearch = searchableText.includes(searchTerm);
        const isVisible = matchesCategory && matchesSearch;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleCount++;
        }
    });

    articleCount.textContent =
        `${visibleCount} ${visibleCount === 1 ? "PUBLICATION" : "PUBLICATIONS"}`;

    if (emptyState) {
        emptyState.hidden = visibleCount > 0;
    }
}

if (articleSearch) {
    articleSearch.addEventListener("input", filterArticles);
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach((item) => {
            const selected = item === button;
            item.classList.toggle("active", selected);
            item.setAttribute("aria-pressed", String(selected));
        });

        filterArticles();
    });
});

filterArticles();

// Initialize Lucide icons
document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide) {
        window.lucide.createIcons();
        console.log("Research page icons initialized.");
    } else {
        console.error("Lucide library not available.");
    }
});