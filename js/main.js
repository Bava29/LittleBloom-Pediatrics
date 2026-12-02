
document.addEventListener("DOMContentLoaded", function () {

    /* Keep the responsive navigation in sync with the current page. */
    const pagePath = window.location.pathname.replace(/\/+$/, "") || "/";
    const currentPath = pagePath === "/"
        ? new URL("index.html", window.location.href).pathname
        : pagePath;
    const desktopActiveLink = document.querySelector(".lb-desktop-nav .lb-nav-link.active");
    const mobileNav = document.querySelector(".lb-mobile-nav-list");

    function isCurrentPage(link) {
        const linkPath = new URL(link.getAttribute("href"), window.location.href)
            .pathname.replace(/\/+$/, "") || "/";
        return linkPath === currentPath;
    }

    document.querySelectorAll(".lb-dropdown-menu a, .lb-mobile-dropdown a").forEach(function (link) {
        const active = isCurrentPage(link);
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
    });

    if (mobileNav) {
        mobileNav.querySelectorAll(":scope > li > a").forEach(function (link) {
            const active = desktopActiveLink &&
                link.getAttribute("href") === desktopActiveLink.getAttribute("href");
            link.classList.toggle("active", Boolean(active));
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });

        const homeToggle = mobileNav.querySelector(".lb-mobile-home-toggle");
        const activeHomePage = mobileNav.querySelector(".lb-mobile-dropdown a.active");
        if (homeToggle) {
            homeToggle.classList.toggle("active", Boolean(activeHomePage));
            if (activeHomePage) homeToggle.setAttribute("aria-current", "page");
            else homeToggle.removeAttribute("aria-current");
        }
    }

    /* =================================
       MOBILE MENU TOGGLE
    ================================= */

    const menuToggle = document.getElementById("lbMenuToggle");
    const mobileMenu = document.getElementById("lbMobileMenu");

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = mobileMenu.classList.toggle("open");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

        });

        // CLOSE MENU WHEN CLICKING OUTSIDE

        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !mobileMenu.contains(event.target)
            ) {
                mobileMenu.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open menu");
            }

        });

        // CLOSE MENU AFTER CLICKING A LINK

        mobileMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open menu");

            });

        });

        // CLOSE MENU WITH ESCAPE KEY

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                mobileMenu.classList.remove("open");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open menu");

            }

        });

    }


    /* =================================
       MOBILE HOME DROPDOWN
    ================================= */

    const homeToggle = document.getElementById("lbHomeToggle");
    const homeItem = document.querySelector(".lb-mobile-home-item");

    if (homeToggle && homeItem) {

        homeToggle.addEventListener("click", function () {

            const isOpen = homeItem.classList.toggle("open");

            homeToggle.setAttribute("aria-expanded", isOpen);

        });

    }


    /* =================================
       DARK MODE
    ================================= */

    const htmlElement = document.documentElement;

    const darkButtons = [
        document.getElementById("lbDesktopDark"),
        document.getElementById("lbMobileDark")
    ].filter(Boolean);

    function updateDarkMode(isDark) {

        htmlElement.classList.toggle("dark-mode", isDark);

        localStorage.setItem("littlebloom-theme", isDark ? "dark" : "light");

        darkButtons.forEach(function (button) {

            const icon = button.querySelector("i");

            if (icon) {
                icon.className = isDark
                    ? "fa-solid fa-sun"
                    : "fa-solid fa-moon";
            }

            button.setAttribute(
                "aria-label",
                isDark ? "Switch to light mode" : "Switch to dark mode"
            );

        });

    }

    // LOAD SAVED THEME

    const savedTheme = localStorage.getItem("littlebloom-theme");

    updateDarkMode(savedTheme === "dark");

    // DARK MODE BUTTON EVENTS

    darkButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isDark = !htmlElement.classList.contains("dark-mode");

            updateDarkMode(isDark);

        });

    });


    /* =================================
       RTL MODE
    ================================= */

    const rtlButtons = [
        document.getElementById("lbDesktopRtl"),
        document.getElementById("lbMobileRtl")
    ].filter(Boolean);

    function updateRTL(isRTL) {

        htmlElement.setAttribute("dir", isRTL ? "rtl" : "ltr");

        localStorage.setItem("littlebloom-direction", isRTL ? "rtl" : "ltr");

        rtlButtons.forEach(function (button) {
            button.setAttribute(
                "aria-pressed",
                isRTL ? "true" : "false"
            );

        });

    }

    // LOAD SAVED DIRECTION

    const savedDirection = localStorage.getItem("littlebloom-direction");

    updateRTL(savedDirection === "rtl");

    // RTL BUTTON EVENTS

    rtlButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const isRTL = htmlElement.getAttribute("dir") !== "rtl";

            updateRTL(isRTL);

        });

    });

});


/* =========================================
   LITTLEBLOOM - DOCTOR CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".lb-doctors-track");
    const cards = document.querySelectorAll(".lb-doctor-card");
    const prevBtn = document.querySelector(".lb-doctor-prev");
    const nextBtn = document.querySelector(".lb-doctor-next");
    const dots = document.querySelectorAll(".lb-doctor-dot");

    if (!track || !cards.length || !prevBtn || !nextBtn) return;

    let currentIndex = 0;

    function getMaxIndex() {
        const viewport = document.querySelector(".lb-doctors-viewport");
        const cardWidth = cards[0].offsetWidth;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        return Math.max(
            0,
            Math.ceil(
                (track.scrollWidth - viewport.clientWidth) /
                (cardWidth + gap)
            )
        );
    }

    function updateCarousel() {

        const cardWidth = cards[0].offsetWidth;
        const gap = parseFloat(getComputedStyle(track).gap) || 0;

        const offset = currentIndex * (cardWidth + gap);

        const isRTL = document.documentElement.getAttribute("dir") === "rtl";

        track.style.transform = isRTL
            ? `translateX(${offset}px)`
            : `translateX(-${offset}px)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= getMaxIndex();
    }

    nextBtn.addEventListener("click", function () {
        if (currentIndex < getMaxIndex()) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            currentIndex = Math.min(index, getMaxIndex());
            updateCarousel();
        });
    });

    updateCarousel();

});



/* =========================================
   LITTLEBLOOM - TESTIMONIAL SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const items = document.querySelectorAll(
        ".lb-testimonial-item"
    );

    const dots = document.querySelectorAll(
        ".lb-testimonial-dot"
    );

    const prevBtn = document.querySelector(
        ".lb-testimonial-prev"
    );

    const nextBtn = document.querySelector(
        ".lb-testimonial-next"
    );

    if (!items.length || !dots.length || !prevBtn || !nextBtn) {
        return;
    }

    let currentIndex = 0;
    let autoSlide;

    function showTestimonial(index) {

        items.forEach(item => {
            item.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        currentIndex = (index + items.length) % items.length;

        items[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");

    }

    function nextTestimonial() {
        showTestimonial(currentIndex + 1);
    }

    function prevTestimonial() {
        showTestimonial(currentIndex - 1);
    }

    function startAutoSlide() {
        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            nextTestimonial();
        }, 6000);
    }

    nextBtn.addEventListener("click", function () {
        nextTestimonial();
        startAutoSlide();
    });

    prevBtn.addEventListener("click", function () {
        prevTestimonial();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {
            showTestimonial(index);
            startAutoSlide();
        });

    });

    showTestimonial(0);
    startAutoSlide();

});


/* =====================================
   SERVICES FAQ ACCORDION
===================================== */

document.querySelectorAll(".lb-services-faq-question").forEach((button) => {

    button.addEventListener("click", function () {

        const currentItem = this.closest(".lb-services-faq-item");
        const isActive = currentItem.classList.contains("active");

        // Close all FAQ items
        document.querySelectorAll(".lb-services-faq-item").forEach((item) => {
            item.classList.remove("active");

            const question = item.querySelector(".lb-services-faq-question");
            const icon = question.querySelector("i");

            question.setAttribute("aria-expanded", "false");
            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");
        });

        // Open selected item
        if (!isActive) {
            currentItem.classList.add("active");

            this.setAttribute("aria-expanded", "true");

            const icon = this.querySelector("i");
            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");
        }

    });

});


/* =====================================
   VACCINATION - AGE SELECTOR
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const ageButtons = document.querySelectorAll(".lb-vax-age-btn");
    const ageTitle = document.getElementById("lbVaxAgeTitle");
    const ageDescription = document.getElementById("lbVaxAgeDescription");
    const vaccineList = document.getElementById("lbVaxVaccineList");
    const vaccineCount = document.getElementById("lbVaxCount");

    const vaccinationData = {

        birth: {
            title: "At Birth",
            description: "Important birth doses help protect your newborn from serious infectious diseases.",
            icon: "fa-baby",
            vaccines: [
                {
                    name: "BCG",
                    description: "Helps protect against severe forms of childhood tuberculosis.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Hepatitis B – Birth Dose",
                    description: "Protects against hepatitis B infection.",
                    icon: "fa-tint"
                },
                {
                    name: "OPV – 0 Dose",
                    description: "Provides an early dose of protection against polio.",
                    icon: "fa-syringe"
                }
            ]
        },

        "6weeks": {
            title: "6 Weeks",
            description: "The first primary vaccine doses help build your baby's protection during early infancy.",
            icon: "fa-baby",
            vaccines: [
                {
                    name: "OPV – 1",
                    description: "First scheduled oral polio vaccine dose.",
                    icon: "fa-syringe"
                },
                {
                    name: "Pentavalent – 1",
                    description: "Protects against diphtheria, pertussis, tetanus, hepatitis B and Hib.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Rotavirus Vaccine – 1",
                    description: "Helps protect against severe rotavirus diarrhoea.",
                    icon: "fa-prescription-bottle"
                },
                {
                    name: "Fractional IPV – 1",
                    description: "First fractional dose of inactivated polio vaccine.",
                    icon: "fa-syringe"
                },
                {
                    name: "PCV – 1",
                    description: "First pneumococcal conjugate vaccine dose.",
                    icon: "fa-shield-alt"
                }
            ]
        },

        "10weeks": {
            title: "10 Weeks",
            description: "The second doses continue the protection started during the earlier vaccination visit.",
            icon: "fa-calendar-check",
            vaccines: [
                {
                    name: "OPV – 2",
                    description: "Second scheduled oral polio vaccine dose.",
                    icon: "fa-syringe"
                },
                {
                    name: "Pentavalent – 2",
                    description: "Second dose for protection against five serious infections.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Rotavirus Vaccine – 2",
                    description: "Second scheduled rotavirus vaccine dose.",
                    icon: "fa-prescription-bottle"
                }
            ]
        },

        "14weeks": {
            title: "14 Weeks",
            description: "The third primary doses and second fractional IPV dose continue your baby's immunization journey.",
            icon: "fa-calendar-check",
            vaccines: [
                {
                    name: "OPV – 3",
                    description: "Third scheduled oral polio vaccine dose.",
                    icon: "fa-syringe"
                },
                {
                    name: "Pentavalent – 3",
                    description: "Third dose of the pentavalent vaccine.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Rotavirus Vaccine – 3",
                    description: "Third scheduled rotavirus vaccine dose.",
                    icon: "fa-prescription-bottle"
                },
                {
                    name: "Fractional IPV – 2",
                    description: "Second fractional dose of inactivated polio vaccine.",
                    icon: "fa-syringe"
                },
                {
                    name: "PCV – 2",
                    description: "Second pneumococcal conjugate vaccine dose.",
                    icon: "fa-shield-alt"
                }
            ]
        },

        "9months": {
            title: "9–12 Months",
            description: "Your child reaches an important milestone with additional protection against vaccine-preventable diseases.",
            icon: "fa-child",
            vaccines: [
                {
                    name: "MR – 1",
                    description: "First dose of measles and rubella vaccine.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "JE – 1",
                    description: "Japanese encephalitis vaccine in applicable endemic areas only.",
                    icon: "fa-syringe"
                },
                {
                    name: "PCV Booster",
                    description: "Booster dose of pneumococcal conjugate vaccine.",
                    icon: "fa-shield-alt"
                }
            ]
        },

        "16months": {
            title: "16–24 Months",
            description: "Booster doses help maintain protection as your child grows into toddlerhood.",
            icon: "fa-child",
            vaccines: [
                {
                    name: "MR – 2",
                    description: "Second dose of measles and rubella vaccine.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "JE – 2",
                    description: "Second Japanese encephalitis dose in applicable endemic areas only.",
                    icon: "fa-syringe"
                },
                {
                    name: "DPT Booster – 1",
                    description: "Booster against diphtheria, pertussis and tetanus.",
                    icon: "fa-shield-alt"
                },
                {
                    name: "OPV Booster",
                    description: "Booster dose of oral polio vaccine.",
                    icon: "fa-syringe"
                }
            ]
        },

        "5years": {
            title: "5–6 Years",
            description: "A booster dose helps continue protection during the early school years.",
            icon: "fa-school",
            vaccines: [
                {
                    name: "DPT Booster – 2",
                    description: "Second booster against diphtheria, pertussis and tetanus.",
                    icon: "fa-shield-virus"
                }
            ]
        },

        "10years": {
            title: "10 Years",
            description: "An important adolescent vaccination milestone in the national schedule.",
            icon: "fa-user",
            vaccines: [
                {
                    name: "Td",
                    description: "Provides protection against tetanus and diphtheria.",
                    icon: "fa-shield-alt"
                }
            ]
        },

        "16years": {
            title: "16 Years",
            description: "The national schedule includes another Td dose during adolescence.",
            icon: "fa-user",
            vaccines: [
                {
                    name: "Td",
                    description: "Scheduled protection against tetanus and diphtheria.",
                    icon: "fa-shield-alt"
                }
            ]
        }

    };

    function updateVaccinationDetails(age) {

        const selectedData = vaccinationData[age];

        if (!selectedData) return;

        ageTitle.textContent = selectedData.title;
        ageDescription.textContent = selectedData.description;

        vaccineCount.textContent =
            selectedData.vaccines.length +
            (selectedData.vaccines.length === 1 ? " vaccine" : " vaccines");

        vaccineList.innerHTML = selectedData.vaccines.map(function (vaccine) {

            return `
                <div class="lb-vax-vaccine-item">
                    <span class="lb-vax-vaccine-icon">
                        <i class="fas ${vaccine.icon}"></i>
                    </span>

                    <div>
                        <h5>${vaccine.name}</h5>
                        <p>${vaccine.description}</p>
                    </div>
                </div>
            `;

        }).join("");

    }

    ageButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            ageButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            updateVaccinationDetails(this.dataset.age);

        });

    });

});


/* =====================================
   VACCINATION - INFORMATION TABS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const vaccineTabs = document.querySelectorAll(".lb-vax-info-tab");
    const infoTitle = document.getElementById("lbVaxInfoTitle");
    const infoIntro = document.getElementById("lbVaxInfoIntro");
    const infoCategory = document.querySelector(".lb-vax-info-category");
    const infoIcon = document.getElementById("lbVaxInfoIcon");
    const infoList = document.getElementById("lbVaxInfoVaccines");
    const infoNote = document.getElementById("lbVaxInfoNote");

    const vaccineInfo = {

        birth: {
            category: "NEWBORN IMMUNIZATION",
            title: "Protection Begins at Birth",
            intro: "Some important vaccines are recommended soon after birth to help protect newborn babies from serious infections.",
            icon: "fa-baby",
            note: "BCG, OPV zero dose and the Hepatitis B birth dose are included at birth in India's National Immunization Schedule.",
            vaccines: [
                {
                    name: "BCG Vaccine",
                    description: "Helps protect against severe forms of childhood tuberculosis.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Hepatitis B Birth Dose",
                    description: "Helps prevent hepatitis B infection, which affects the liver.",
                    icon: "fa-syringe"
                },
                {
                    name: "OPV – Zero Dose",
                    description: "An early oral dose that helps protect against polio.",
                    icon: "fa-tint"
                }
            ]
        },

        combo: {
            category: "COMBINATION VACCINE",
            title: "Five-in-One Protection",
            intro: "The pentavalent vaccine combines protection against five important infectious diseases in one vaccine.",
            icon: "fa-shield-virus",
            note: "Pentavalent vaccine is scheduled at 6, 10 and 14 weeks under India's National Immunization Schedule.",
            vaccines: [
                {
                    name: "Diphtheria",
                    description: "A bacterial infection that can affect the throat, heart and nerves.",
                    icon: "fa-shield-alt"
                },
                {
                    name: "Pertussis",
                    description: "Also known as whooping cough, it can cause severe coughing, especially in babies.",
                    icon: "fa-lungs"
                },
                {
                    name: "Tetanus",
                    description: "A serious bacterial disease that can cause painful muscle stiffness and spasms.",
                    icon: "fa-heartbeat"
                },
                {
                    name: "Hepatitis B",
                    description: "A viral infection that affects the liver.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "Hib Disease",
                    description: "Helps protect against serious Hib infections, including some forms of meningitis and pneumonia.",
                    icon: "fa-brain"
                }
            ]
        },

        polio: {
            category: "POLIO IMMUNIZATION",
            title: "Protection Against Polio",
            intro: "Polio is a viral disease that can affect the nervous system and may cause permanent paralysis. Vaccination helps prevent it.",
            icon: "fa-hand-holding-medical",
            note: "India's schedule includes both oral polio vaccine and fractional inactivated polio vaccine doses.",
            vaccines: [
                {
                    name: "OPV – Oral Polio Vaccine",
                    description: "Given as oral drops to help protect children against poliovirus.",
                    icon: "fa-tint"
                },
                {
                    name: "IPV – Inactivated Polio Vaccine",
                    description: "An injectable vaccine that helps build protection against polio.",
                    icon: "fa-syringe"
                },
                {
                    name: "Polio Booster",
                    description: "A scheduled booster dose helps maintain protection during childhood.",
                    icon: "fa-shield-alt"
                }
            ]
        },

        rotavirus: {
            category: "ROTAVIRUS IMMUNIZATION",
            title: "Protection From Rotavirus",
            intro: "Rotavirus can cause severe diarrhoea and dehydration in infants and young children. Vaccination helps reduce the risk of severe illness.",
            icon: "fa-tint",
            note: "Rotavirus vaccine is given orally. Follow the age and dose schedule advised by your child's healthcare provider.",
            vaccines: [
                {
                    name: "Rotavirus Vaccine – Dose 1",
                    description: "The first scheduled dose helps begin protection against rotavirus diarrhoea.",
                    icon: "fa-tint"
                },
                {
                    name: "Rotavirus Vaccine – Dose 2",
                    description: "Continues the vaccination course and builds protection.",
                    icon: "fa-tint"
                },
                {
                    name: "Rotavirus Vaccine – Dose 3",
                    description: "A further scheduled dose, where included in the vaccine schedule.",
                    icon: "fa-shield-virus"
                }
            ]
        },

        other: {
            category: "ADDITIONAL CHILDHOOD VACCINES",
            title: "More Protection as Children Grow",
            intro: "Other vaccines in the national programme help protect children from additional infections at different ages.",
            icon: "fa-heartbeat",
            note: "JE vaccine is provided in applicable endemic districts. Availability and exact schedules can vary by location and programme.",
            vaccines: [
                {
                    name: "MR Vaccine",
                    description: "Helps protect against measles and rubella.",
                    icon: "fa-shield-virus"
                },
                {
                    name: "PCV",
                    description: "Helps protect against pneumococcal diseases, including some forms of pneumonia and meningitis.",
                    icon: "fa-lungs"
                },
                {
                    name: "JE Vaccine",
                    description: "Helps protect against Japanese encephalitis in applicable endemic areas.",
                    icon: "fa-syringe"
                },
                {
                    name: "DPT Booster",
                    description: "Provides booster protection against diphtheria, pertussis and tetanus.",
                    icon: "fa-shield-alt"
                },
                {
                    name: "Td Vaccine",
                    description: "Provides protection against tetanus and diphtheria during adolescence.",
                    icon: "fa-user-shield"
                }
            ]
        }

    };

    function updateVaccineInfo(key) {

        const data = vaccineInfo[key];

        if (!data) return;

        infoCategory.textContent = data.category;
        infoTitle.textContent = data.title;
        infoIntro.textContent = data.intro;
        infoIcon.innerHTML = `<i class="fas ${data.icon}"></i>`;
        infoNote.textContent = data.note;

        infoList.innerHTML = data.vaccines.map(function (vaccine) {

            return `
                <div class="lb-vax-info-vaccine">
                    <div class="lb-vax-info-vaccine-icon">
                        <i class="fas ${vaccine.icon}"></i>
                    </div>

                    <div>
                        <h4>${vaccine.name}</h4>
                        <p>${vaccine.description}</p>
                    </div>
                </div>
            `;

        }).join("");

    }

    vaccineTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            vaccineTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

            updateVaccineInfo(this.dataset.vaccine);

        });

    });

});

/* =================================
   VACCINATION REMINDER INTERACTION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const vaccineSelect = document.getElementById("lbVaxReminderName");
    const dateInput = document.getElementById("lbVaxReminderDate");
    const reminderButton = document.getElementById("lbVaxReminderButton");

    const resultTitle = document.getElementById("lbVaxReminderResultTitle");
    const resultText = document.getElementById("lbVaxReminderResultText");

    if (!vaccineSelect || !dateInput || !reminderButton) return;

    // Prevent selecting past dates
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;

    reminderButton.addEventListener("click", function () {

        const vaccine = vaccineSelect.value;
        const selectedDate = dateInput.value;

        if (!vaccine || !selectedDate) {
            resultTitle.textContent = "Complete the details";
            resultText.textContent =
                "Please select a vaccine and vaccination due date.";
            return;
        }

        const dueDate = new Date(selectedDate + "T00:00:00");
        const currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        if (isNaN(dueDate.getTime())) {
            resultTitle.textContent = "Invalid date";
            resultText.textContent =
                "Please select a valid vaccination date.";
            return;
        }

        if (dueDate < currentDate) {
            resultTitle.textContent = "Date has already passed";
            resultText.textContent =
                "Please choose today or a future vaccination date.";
            return;
        }

        const daysDifference = Math.round(
            (dueDate - currentDate) / (1000 * 60 * 60 * 24)
        );

        const formattedDate = dueDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        let countdownText = "";

        if (daysDifference === 0) {
            countdownText = "The vaccination is scheduled for today!";
        } else if (daysDifference === 1) {
            countdownText = "Your vaccination is scheduled for tomorrow.";
        } else {
            countdownText =
                daysDifference + " days remaining until vaccination.";
        }

        resultTitle.textContent = vaccine + " – " + formattedDate;
        resultText.textContent = countdownText;

    });

});

/* =====================================
   VACCINATION CARE TABS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const careTabs = document.querySelectorAll(".lb-vax-care-tab");

    const carePanels = {
        before: document.getElementById("lbVaxCareBefore"),
        after: document.getElementById("lbVaxCareAfter")
    };

    careTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            const selectedCare = tab.dataset.care;

            // Remove active class from all tabs
            careTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            // Hide all panels
            Object.values(carePanels).forEach(function (panel) {
                panel.classList.remove("active");
            });

            // Activate selected tab
            tab.classList.add("active");

            // Show selected panel
            if (carePanels[selectedCare]) {
                carePanels[selectedCare].classList.add("active");
            }

        });

    });

});

/* =====================================
   VACCINATION FAQ ACCORDION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".lb-vax-faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".lb-vax-faq-question");

        question.addEventListener("click", function () {

            const isAlreadyActive = item.classList.contains("active");

            // Close all FAQ items
            faqItems.forEach(function (faq) {

                faq.classList.remove("active");

                const faqButton = faq.querySelector(
                    ".lb-vax-faq-question"
                );

                faqButton.setAttribute("aria-expanded", "false");

            });

            // Open clicked item
            if (!isAlreadyActive) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });

});


// CONTACT FORM - FRONTEND DEMO
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("lbContactForm");
    const statusMessage = document.getElementById("lbContactFormStatus");

    if (!contactForm || !statusMessage) return;

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        statusMessage.textContent =
            "Thank you! Your message has been prepared successfully.";

        contactForm.reset();
    });

});
