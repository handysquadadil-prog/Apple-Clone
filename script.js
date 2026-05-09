const nav = document.querySelector("nav");
const navToggle = document.querySelector(".navToggle");
const navItems = document.querySelectorAll(".navItem");
const navLabels = document.querySelectorAll(".navLabel");
const megaMenus = document.querySelectorAll(".megaMenu");
const mainContent = document.getElementById("mainContent");

const closeAllMegaMenus = () => {
    megaMenus.forEach((menu) => {
        menu.style.display = "none";
        menu.classList.remove("active");
    });
    mainContent.classList.remove("blurBackground");
};

navToggle?.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("navOpen");
});

navLabels.forEach((label) => {
    label.addEventListener("click", (event) => {
        if (window.innerWidth > 768) return;
        const item = event.currentTarget.closest(".navItem");
        const megaMenu = item.querySelector(".megaMenu");
        const isOpen = megaMenu.style.display === "flex" || megaMenu.classList.contains("active");

        closeAllMegaMenus();

        if (!isOpen) {
            megaMenu.style.display = "flex";
            megaMenu.classList.add("active");
        }

        event.stopPropagation();
    });
});

document.addEventListener("click", (event) => {
    if (window.innerWidth > 768) return;
    if (!event.target.closest("nav")) {
        nav.classList.remove("navOpen");
        navToggle?.setAttribute("aria-expanded", "false");
        closeAllMegaMenus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        nav.classList.remove("navOpen");
        navToggle?.setAttribute("aria-expanded", "false");
        closeAllMegaMenus();
    }
});

navItems.forEach((item) => {
    const megaMenu = item.querySelector(".megaMenu");

    item.addEventListener("mouseenter", () => {
        if (window.innerWidth <= 768) return;
        closeAllMegaMenus();
        megaMenu.style.display = "flex";
        mainContent.classList.add("blurBackground");
    });

    item.addEventListener("mouseleave", () => {
        if (window.innerWidth <= 768) return;
        setTimeout(() => {
            if (!megaMenu.matches(":hover")) {
                megaMenu.style.display = "none";
                const anyMenuOpen = [...megaMenus].some((menu) => menu.style.display === "flex");
                if (!anyMenuOpen) {
                    mainContent.classList.remove("blurBackground");
                }
            }
        }, 100);
    });

    megaMenu.addEventListener("mouseleave", () => {
        if (window.innerWidth <= 768) return;
        megaMenu.style.display = "none";
        const anyMenuOpen = [...megaMenus].some((menu) => menu.style.display === "flex");
        if (!anyMenuOpen) {
            mainContent.classList.remove("blurBackground");
        }
    });
});
// Small thumbnail swiper (must be initialized first for thumbs to work)
const smallSwiper = new Swiper(".smallSwiper", {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 12,
    grabCursor: true,
    watchSlidesProgress: true,
    breakpoints: {
        768: { slidesPerView: 4 },
        1200: { slidesPerView: 5 },
    },
});

// Big main swiper linked to small swiper as thumbs
const bigSwiper = new Swiper(".bigSwiper", {
    loop: true,
    centeredSlides: true,
    slidesPerView: 1.3,
    spaceBetween: 20,
    speed: 900,
    grabCursor: true,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".entPagination",
        clickable: true,
    },
    thumbs: {
        swiper: smallSwiper,
    },
    breakpoints: {
        768: { slidesPerView: 1.5 },
        1200: { slidesPerView: 1.8 },
    },
});