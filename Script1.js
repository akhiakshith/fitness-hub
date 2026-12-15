const body = document.body;
const nav = document.querySelector("nav");
const sidebarOpen = document.querySelector(".sidebarOpen");
const sidebarClose = document.querySelector(".sidebarClose");

// The shared script is used by pages with different navigation layouts.
// Attach handlers only when the relevant controls exist on that page.
sidebarOpen?.addEventListener("click", () => {
    nav?.classList.add("active");
});

sidebarClose?.addEventListener("click", () => {
    nav?.classList.remove("active");
});

body?.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !nav) return;

    if (!target.closest(".sidebarOpen") && !target.closest(".menu")) {
        nav.classList.remove("active");
    }
});

function checkScreenSize() {
    const leftSection = document.getElementById("leftSection");
    const rightSection = document.getElementById("rightSection");
    const leftSection2 = document.getElementById("leftSection2");
    const rightSection2 = document.getElementById("rightSection2");

    if (window.innerWidth >= 768) return;

    if (leftSection?.parentNode && rightSection?.parentNode === leftSection.parentNode) {
        leftSection.parentNode.insertBefore(rightSection, leftSection);
    }
    if (leftSection2?.parentNode && rightSection2?.parentNode === leftSection2.parentNode) {
        leftSection2.parentNode.insertBefore(rightSection2, leftSection2);
    }
}


// Apply the mobile layout adjustment on first load and when the viewport changes.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkScreenSize, { once: true });
} else {
    checkScreenSize();
}
window.addEventListener("resize", checkScreenSize);
