document.addEventListener("DOMContentLoaded", () => {
    const searchToggle = document.getElementById("searchToggle");
    const searchInput = document.getElementById("searchInput");
    const closeSearch = document.createElement("button");
    closeSearch.className = "close-search";
    closeSearch.textContent = "✕";
    searchInput.insertAdjacentElement("afterend", closeSearch);

    const openMenu = document.getElementById("openMenu");
    const closeMenu = document.getElementById("closeMenu");
    const dropdownMenu = document.getElementById("dropdownMenu");
    const langToggle = document.getElementById("langToggle");
    const langMenu = document.getElementById("langMenu");

    searchToggle.addEventListener("click", () => {
        searchInput.classList.add("active");
        searchInput.focus();
    });

    closeSearch.addEventListener("click", () => {
        searchInput.classList.remove("active");
    });

    openMenu.addEventListener("click", () => {
        dropdownMenu.style.display = "flex";
    });

    closeMenu.addEventListener("click", () => {
        dropdownMenu.style.display = "none";
    });

    langToggle.addEventListener("click", (e) => {
        e.stopPropagation(); // prevents closing when clicking inside
        langMenu.style.display =
            langMenu.style.display === "block" ? "none" : "block";
    });

    document.addEventListener("click", (e) => {
        if (!langMenu.contains(e.target) && e.target !== langToggle) {
            langMenu.style.display = "none";
        }
    });
});
