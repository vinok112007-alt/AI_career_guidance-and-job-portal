(() => {
    const storageKey = "careerGuide.embeddedSystems.theme.v1";
    let theme = "dark";
    try {
        theme = localStorage.getItem(storageKey) === "light" ? "light" : "dark";
    } catch { /* Use the default theme when browser storage is unavailable. */ }

    function applyTheme() {
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll("[data-theme-toggle]").forEach(button => {
            const nextTheme = theme === "dark" ? "light" : "dark";
            const label = `Switch to ${nextTheme} theme`;
            button.setAttribute("aria-label", label);
            button.title = label;
            button.setAttribute("aria-pressed", String(theme === "light"));
            button.innerHTML = theme === "dark"
                ? '<i class="fa-solid fa-sun"></i>'
                : '<i class="fa-solid fa-moon"></i>';
        });
    }

    applyTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach(button => button.addEventListener("click", () => {
        theme = theme === "dark" ? "light" : "dark";
        try { localStorage.setItem(storageKey, theme); } catch { /* Theme still changes for this visit. */ }
        applyTheme();
    }));
})();