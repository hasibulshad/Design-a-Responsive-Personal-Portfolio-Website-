/* =====================================================
   Resume section tabs and tab contents
===================================================== */
const resumePortfolioTabBtn = document.querySelectorAll(".resume-tabs .tab-btn");
const resumeTabContent = document.querySelectorAll(".resume-tab-content");

const resumeTabNav = function(index) {
   resumeTabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("active");
   });

   resumePortfolioTabBtn.forEach((tabBtn) => {
      tabBtn.classList.remove("active");
   });

   if (resumeTabContent[index]) {
      resumeTabContent[index].style.display = "flex";
      setTimeout(() => {
         resumeTabContent[index].classList.add("active");
      }, 100);
   }

   if (resumePortfolioTabBtn[index]) {
      resumePortfolioTabBtn[index].classList.add("active");
   }
};

resumePortfolioTabBtn.forEach((tabBtn, i) => {
   tabBtn.addEventListener("click", () => {
      resumeTabNav(i);
   });
});

/* =====================================================
   Service modal open/close function
===================================================== */
const serviceCardWithModals = document.querySelectorAll(".service-container .card-with-modal");

serviceCardWithModals.forEach((serviceCardWithModal) => {
    const serviceCard = serviceCardWithModal.querySelector(".service-card");
    const serviceBackDrop = serviceCardWithModal.querySelector(".service-modal-backdrop");
    const serviceModal = serviceCardWithModal.querySelector(".service-modal");
    const modalCloseBtn = serviceCardWithModal.querySelector(".modal-close-btn");

    if (serviceCard && serviceBackDrop && serviceModal && modalCloseBtn) {
        serviceCard.addEventListener("click", () => {
            serviceBackDrop.style.display = "flex";
            setTimeout(() => {
                serviceBackDrop.classList.add("active");
                serviceModal.classList.add("active");
            }, 100);
        });

        modalCloseBtn.addEventListener("click", () => {
            serviceBackDrop.classList.remove("active");
            serviceModal.classList.remove("active");
            setTimeout(() => {
                serviceBackDrop.style.display = "none";
            }, 500);
        });
    }
});

/* =====================================================
   Portfolio modals, tabs and cards filter
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const portfolioTabs = document.querySelector(".portfolio-tabs");
    if (portfolioTabs) {
        const portfolioTabBtns = portfolioTabs.querySelectorAll(".tab-btn");
        const cardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal");

        portfolioTabBtns.forEach((tabBtn) => {
            tabBtn.addEventListener("click", () => {
                const filter = tabBtn.getAttribute("data-filter");

                cardsWithModals.forEach((cardWithModal) => {
                    if(filter === "all" || cardWithModal.classList.contains(filter)){
                        cardWithModal.classList.remove("hidden");
                        setTimeout(() => {
                            cardWithModal.style.opacity = "1";
                            cardWithModal.style.transition = ".5s ease";
                        }, 1);
                    } else {
                        cardWithModal.classList.add("hidden");
                        setTimeout(() => {
                            cardWithModal.style.opacity = "0";
                            cardWithModal.style.transition = ".5s ease";
                        }, 1);
                    }
                });

                portfolioTabBtns.forEach((btn) => btn.classList.remove("active"));
                tabBtn.classList.add("active");
            });
        });
    }
});

const portfolioCardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal");

portfolioCardsWithModals.forEach((portfolioCardWithModal) => {
    const portfolioCard = portfolioCardWithModal.querySelector(".portfolio-card");
    const portfolioBackdrop = portfolioCardWithModal.querySelector(".portfolio-modal-backdrop");
    const portfolioModal = portfolioCardWithModal.querySelector(".portfolio-modal");
    const modalCloseBtn = portfolioCardWithModal.querySelector(".modal-close-btn");

    if (portfolioCard && portfolioBackdrop && portfolioModal && modalCloseBtn) {
        portfolioCard.addEventListener("click", () => {
            portfolioBackdrop.style.display = "flex";
            setTimeout(() => {
                portfolioBackdrop.classList.add("active");
                portfolioModal.classList.add("active");
            }, 100);
        });

        modalCloseBtn.addEventListener("click", () => {
            portfolioBackdrop.classList.remove("active");
            portfolioModal.classList.remove("active");
            setTimeout(() => {
                portfolioBackdrop.style.display = "none";
            }, 500);
        });
    }
});

/* =====================================================
   Testimonial Swiper
===================================================== */
if (document.querySelector(".sue-client-swiper")) {
    var swiper = new Swiper(".sue-client-swiper", {
          slidesPerView: 1,
          centeredSlides: false,
          slidesPerGroupSkip: 1,
          grabCursor: true,
          keyboard: { enabled: true },
          breakpoints: {
            769: { slidesPerView: 2, slidesPerGroup: 2 },
          },
          scrollbar: { el: ".swiper-scrollbar" },
          navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },
          pagination: { el: ".swiper-pagination", clickable: true },
    });
}

/* =====================================================
   EmailJS Integration
===================================================== */
(function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: "PLP1wfiMWk9azEfkG" });
    }
})();

const sueContactForm = document.getElementById("sue-contact-form");
const sueContactFormAlert = document.querySelector(".contact-form-alert");

if (sueContactForm && sueContactFormAlert) {
    sueContactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        if (typeof emailjs === 'undefined' || typeof emailjs.sendForm !== 'function') {
            sueContactFormAlert.innerHTML = "<span>Email service unavailable.</span> <i class='ri-file-warning-fill'></i>";
            return;
        }

        emailjs.sendForm('service_gan7xeh', 'template_zegstw2', '#sue-contact-form')
            .then(() => {
                sueContactFormAlert.innerHTML = "<span>Your message sent successfully!</span> <i class='ri-checkbox-circle-fill'></i>";
                sueContactForm.reset();
                setTimeout(() => { sueContactFormAlert.innerHTML = ""; }, 5000);
            })
            .catch((error) => {
                sueContactFormAlert.innerHTML = "<span>Message not sent</span> <i class='ri-file-warning-fill'></i>";
                sueContactFormAlert.title = error;
            });
    });
}

/* =====================================================
   Header Shrink on Scroll
===================================================== */
window.addEventListener("scroll", () => {
    const sueHeader = document.querySelector(".sue-header");
    if (sueHeader) {
        sueHeader.classList.toggle("shrink", window.scrollY > 0);
    }
});

/* =====================================================
   Bottom Navigation Active Logic & Animations
===================================================== */
window.addEventListener("scroll", () => {
    const navMenuSections = document.querySelectorAll(".nav-menu-section");
    const scrollY = window.pageYOffset;

    navMenuSections.forEach((navMenuSection) => {
        let sectionHeight = navMenuSection.offsetHeight;
        let sectionTop = navMenuSection.offsetTop - 60;
        let id = navMenuSection.getAttribute("id");
        const menuLink = document.querySelector(`.bottom-nav .menu li a[href*="${id}"]`);

        if (!menuLink) return;

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            menuLink.classList.add("current");
        } else {
            menuLink.classList.remove("current");
        }
    });
});

window.addEventListener("DOMContentLoaded", () => {
    const bottomNav = document.querySelector(".bottom-nav");
    if (bottomNav) bottomNav.classList.toggle("active", window.scrollY < 10);
});

const bottomNav = document.querySelector(".bottom-nav");
const menuHideBtn = document.querySelector(".menu-hide-btn");
const menuShowBtn = document.querySelector(".menu-show-btn");
let navTimeout;

window.addEventListener("scroll", () => {
    if (!bottomNav || !menuHideBtn || !menuShowBtn) return;

    bottomNav.classList.add("active");
    menuShowBtn.classList.remove("active");

    if(window.scrollY < 10){
        menuHideBtn.classList.remove("active");
        clearTimeout(navTimeout);
        navTimeout = setTimeout(() => { bottomNav.classList.add("active"); }, 2500);
    }

    if(window.scrollY > 10){
        menuHideBtn.classList.add("active");
        clearTimeout(navTimeout);
        navTimeout = setTimeout(() => {
            bottomNav.classList.remove("active");
            menuShowBtn.classList.add("active");
        }, 2500);
    }
});

if (menuHideBtn && menuShowBtn && bottomNav) {
    menuHideBtn.addEventListener("click", () => {
        bottomNav.classList.toggle("active");
        menuHideBtn.classList.toggle("active");
        menuShowBtn.classList.toggle("active");
    });

    menuShowBtn.addEventListener("click", () => {
        bottomNav.classList.toggle("active");
        menuHideBtn.classList.add("active");
        menuShowBtn.classList.toggle("active");
    });
}

/* =====================================================
   To-Top Button & Indicator
===================================================== */
window.addEventListener("scroll", () => {
    const toTopBtn = document.querySelector(".to-top-btn");
    const scrollIndicatorBar = document.querySelector(".scroll-indicator-bar");

    if (toTopBtn) toTopBtn.classList.toggle("active", window.scrollY > 0);

    if (scrollIndicatorBar) {
        const pageScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollValue = height > 0 ? (pageScroll / height) * 100 : 0;
        scrollIndicatorBar.style.height = scrollValue + "%";
    }
});

/* =====================================================
   Customized Cursor
===================================================== */
const cursor = document.querySelector(".cursor");
if (cursor) {
    const cursorDot = cursor.querySelector(".cursor-dot");
    const cursorCircle = cursor.querySelector(".cursor-circle");

    document.addEventListener("mousemove", (e) => {
        let x = e.clientX;
        let y = e.clientY;
        cursorDot.style.top = y + "px";
        cursorDot.style.left = x + "px";
        cursorCircle.style.top = y + "px";
        cursorCircle.style.left = x + "px";
    });

    const cursorHoverLinks = document.querySelectorAll("body a, .theme-btn, .sue-main-btn, .portfolio-tabs .tab-btn, .resume-tabs .tab-btn, .swiper-button-next, .swiper-button-prev, .service-card");

    cursorHoverLinks.forEach((link) => {
        link.addEventListener("mouseover", () => {
            cursorDot.classList.add("large");
            cursorCircle.style.display = "none";
        });
        link.addEventListener("mouseout", () => {
            cursorDot.classList.remove("large");
            cursorCircle.style.display = "block";
        });
    });
}

/* =====================================================
   Dark/Light Theme LocalStorage Logic
===================================================== */
const themeBtn = document.querySelector(".theme-btn");
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        themeBtn.classList.toggle("active-sun-icon");
        document.body.classList.toggle("light-theme");

        const getCurrentIcon = () => themeBtn.classList.contains("active-sun-icon") ? "sun" : "moon";
        const getCurrentTheme = () => document.body.classList.contains("light-theme") ? "light" : "dark";

        localStorage.setItem("sue-saved-icon", getCurrentIcon());
        localStorage.setItem("sue-saved-theme", getCurrentTheme());
    });
}

const savedIcon = localStorage.getItem("sue-saved-icon");
const savedTheme = localStorage.getItem("sue-saved-theme");

document.addEventListener("DOMContentLoaded", () => {
    if (themeBtn) themeBtn.classList[savedIcon === "sun" ? "add" : "remove"]("active-sun-icon");
    document.body.classList[savedTheme === "light" ? "add" : "remove"]("light-theme");
});

/* =====================================================
   ScrollReveal JS Animations
===================================================== */
if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal({ 
        reset: true,
        distance: '40px',
        duration: 2000,
        delay: 300,
    });

    ScrollReveal().reveal('.avatar-img', { delay: 100, origin: 'top' }); 
    ScrollReveal().reveal('.avatar-info, .section-title', { delay: 200, origin: 'top' });
    ScrollReveal().reveal('.home-social, .home-scroll-btn, .copy-right', { delay: 400, origin: 'bottom' });
    ScrollReveal().reveal('.about-img', { delay: 400, origin: 'top' });
    ScrollReveal().reveal('.about-info, .sue-footer .sue-logo', { delay: 200, origin: 'bottom' });
    ScrollReveal().reveal('.pro-card, .about-buttons .sue-main-btn, .resume-tabs .tab-btn, .portfolio-tabs .tab-btn', { delay: 300, origin: 'right', interval: 150 });
    ScrollReveal().reveal('#resume .section-content', { delay: 400, origin: 'bottom'});
    ScrollReveal().reveal('.service-card, .portfolio-card, .contact-item, .contact-social-links li, .footer-menu .menu-item', { delay: 200, origin: 'bottom', interval: 150});
    ScrollReveal().reveal('.sue-client-swiper, .contact-form-body', { delay: 400, origin: 'right'});
    ScrollReveal().reveal('.contact-info h3', { delay: 100, origin: 'bottom', interval: 150});
}