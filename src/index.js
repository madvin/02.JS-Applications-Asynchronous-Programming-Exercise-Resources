document.addEventListener("DOMContentLoaded", () => {
    // Menu toggle functionality
    const openMenuBtn = document.getElementById("openMenu");
    const closeMenuBtn = document.getElementById("closeMenu");
    const dropdownMenu = document.getElementById("dropdownMenu");

    openMenuBtn.addEventListener("click", () => {
        dropdownMenu.classList.add("open");
    });

    closeMenuBtn.addEventListener("click", () => {
        dropdownMenu.classList.remove("open");
    });

    // Language picker functionality
    const langToggle = document.getElementById("langToggle");
    const langMenu = document.getElementById("langMenu");
    const mobileLangToggle = document.getElementById("mobileLangToggle");
    const mobileLangMenu = document.getElementById("mobileLangMenu");

    const setupLangToggle = (toggle, menu) => {
        toggle.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.classList.toggle("show");
        });
    };

    setupLangToggle(langToggle, langMenu);
    setupLangToggle(mobileLangToggle, mobileLangMenu);

    // Close language menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!langMenu.contains(e.target) && !e.target.matches("#langToggle")) {
            langMenu.classList.remove("show");
        }
        if (
            !mobileLangMenu.contains(e.target) &&
            !e.target.matches("#mobileLangToggle")
        ) {
            mobileLangMenu.classList.remove("show");
        }
    });

    // Search toggle functionality
    const searchToggle = document.getElementById("searchToggle");
    const navCenter = document.querySelector(".nav-center");
    const searchInput = document.getElementById("searchInput");

    searchToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        navCenter.classList.toggle("search-active");
        if (navCenter.classList.contains("search-active")) {
            searchInput.focus();
        }
    });

    // Close search when clicking outside of the nav-center
    document.addEventListener("click", (e) => {
        if (!navCenter.contains(e.target)) {
            navCenter.classList.remove("search-active");
        }
    });
});
