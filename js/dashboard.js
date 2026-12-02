
document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    // SIDEBAR ELEMENTS
    const sidebar = document.getElementById("lbSidebar");
    const menuToggle = document.getElementById("lbMenuToggle");
    const closeSidebarButton = document.getElementById("lbSidebarClose");
    const sidebarOverlay = document.getElementById("lbSidebarOverlay");

    function openSidebar() {
        sidebar.classList.add("active");
        sidebarOverlay.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    function closeSidebar() {
        sidebar.classList.remove("active");
        sidebarOverlay.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }

    menuToggle.addEventListener("click", function () {
        if (sidebar.classList.contains("active")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    if (closeSidebarButton) {
        closeSidebarButton.addEventListener("click", closeSidebar);
    }

    sidebarOverlay.addEventListener("click", closeSidebar);

    // Close sidebar when selecting a menu on tablet/mobile
    document.querySelectorAll(".lb-sidebar-link").forEach(function (link) {
        link.addEventListener("click", function () {
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });

    // LOGOUT CONFIRMATION
    const logoutBtn = document.getElementById("lbLogoutBtn");
    const logoutModal = document.getElementById("lbLogoutModal");
    const cancelLogout = document.getElementById("lbCancelLogout");
    const confirmLogout = document.getElementById("lbConfirmLogout");

    function closeLogoutModal() {
        logoutModal.classList.remove("active");
    }

    logoutBtn.addEventListener("click", function () {
        logoutModal.classList.add("active");
    });

    cancelLogout.addEventListener("click", closeLogoutModal);

    logoutModal.addEventListener("click", function (event) {
        if (event.target === logoutModal) {
            closeLogoutModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeLogoutModal();
            closeSidebar();
        }
    });

    confirmLogout.addEventListener("click", function () {
        // Replace this with your real logout route/backend action.
        window.location.href = "login.html";
    });

    // DARK MODE
    const themeToggle = document.getElementById("lbThemeToggle");

    function applyTheme(theme) {
        html.classList.toggle("dark-mode", theme === "dark");

        themeToggle.innerHTML = theme === "dark"
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';
    }

    const savedTheme = localStorage.getItem("littlebloom-theme") || "light";
    applyTheme(savedTheme);

    themeToggle.addEventListener("click", function () {
        const newTheme = html.classList.contains("dark-mode") ? "light" : "dark";
        localStorage.setItem("littlebloom-theme", newTheme);
        applyTheme(newTheme);
    });

    // RTL MODE
    const rtlToggle = document.getElementById("lbRtlToggle");

    function applyDirection(direction) {
        html.setAttribute("dir", direction);
        localStorage.setItem("littlebloom-direction", direction);

        rtlToggle.innerHTML = direction === "rtl"
            ? '<i class="fa-solid fa-right-left"></i>'
            : '<i class="fa-solid fa-right-left"></i>';

        if (window.innerWidth <= 1024) {
            closeSidebar();
        }
    }

    const savedDirection = localStorage.getItem("littlebloom-direction") || "ltr";
    applyDirection(savedDirection);

    rtlToggle.addEventListener("click", function () {
        const newDirection = html.getAttribute("dir") === "rtl" ? "ltr" : "rtl";
        applyDirection(newDirection);
    });

    // RESET SIDEBAR WHEN RETURNING TO DESKTOP WIDTH
    window.addEventListener("resize", function () {
        if (window.innerWidth > 1024) {
            closeSidebar();
        }
    });

});

/* =========================================
   LITTLEBLOOM DASHBOARD OVERVIEW JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // CHILD SELECTOR
    const childSelect = document.getElementById("lbChildSelect");
    const childName = document.getElementById("lbChildName");
    const childAge = document.getElementById("lbChildAge");
    const weightValue = document.getElementById("lbWeightValue");
    const heightValue = document.getElementById("lbHeightValue");

    const children = {
        aarav: {
            name: "Aarav Sharma",
            age: "2 years 4 months",
            gender: "Male",
            weight: "12.4",
            height: "88"
        },
        diya: {
            name: "Diya Sharma",
            age: "1 year 8 months",
            gender: "Female",
            weight: "10.8",
            height: "82"
        }
    };

    if (childSelect) {
        childSelect.addEventListener("change", function () {
            const selectedChild = children[this.value];

            if (!selectedChild) return;

            childName.textContent = selectedChild.name;
            childAge.innerHTML =
                selectedChild.age + " <span>•</span> " + selectedChild.gender;

            weightValue.innerHTML =
                selectedChild.weight + ' <small>kg</small>';

            heightValue.innerHTML =
                selectedChild.height + ' <small>cm</small>';

            drawGrowthChart();
        });
    }


    // APPOINTMENT DETAILS MODAL
    const appointmentModal = document.getElementById("lbAppointmentModal");
    const detailsButton = document.getElementById("lbAppointmentDetailsBtn");
    const modalClose = document.getElementById("lbAppointmentModalClose");

    function closeAppointmentModal() {
        if (appointmentModal) {
            appointmentModal.classList.remove("show");
        }
    }

    if (detailsButton && appointmentModal) {
        detailsButton.addEventListener("click", function () {
            appointmentModal.classList.add("show");
        });
    }

    if (modalClose) {
        modalClose.addEventListener("click", closeAppointmentModal);
    }

    if (appointmentModal) {
        appointmentModal.addEventListener("click", function (event) {
            if (event.target === appointmentModal) {
                closeAppointmentModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeAppointmentModal();
        }
    });


    // GROWTH CHART
    const chartCanvas = document.getElementById("lbGrowthChart");
    const chartTitle = document.getElementById("lbGrowthChartTitle");
    const growthTabs = document.querySelectorAll(
        ".lb-dashboard-growth-tabs button"
    );
    const growthPeriod = document.getElementById("lbGrowthPeriod");

    let currentGrowthType = "weight";

    const growthData = {
        aarav: {
            weight: [10.8, 11.2, 11.6, 12.0, 12.4],
            height: [83, 84, 85, 87, 88]
        },
        diya: {
            weight: [9.6, 9.9, 10.2, 10.5, 10.8],
            height: [77, 78, 79, 81, 82]
        }
    };

    const chartLabels = ["August", "September", "October", "November", "December"];

    function drawGrowthChart() {
        if (!chartCanvas) return;

        const context = chartCanvas.getContext("2d");
        const selectedChild = childSelect ? childSelect.value : "aarav";

        const values = growthData[selectedChild][currentGrowthType];
        const period = growthPeriod ? growthPeriod.value : "all";

        let visibleValues = values;
        let visibleLabels = chartLabels;

        if (period !== "all") {
            const count = Number(period);
            visibleValues = values.slice(-count);
            visibleLabels = chartLabels.slice(-count);
        }

        const rect = chartCanvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const pixelRatio = window.devicePixelRatio || 1;

        chartCanvas.width = width * pixelRatio;
        chartCanvas.height = height * pixelRatio;

        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.clearRect(0, 0, width, height);

        const isDark = document.documentElement.classList.contains("dark-mode");

        const textColor = isDark ? "#C8D5DE" : "#82909D";
        const lineColor = "#4A9B78";
        const gridColor = isDark ? "#344956" : "#E9EEF2";

        const padding = {
            top: 15,
            right: 18,
            bottom: 30,
            left: 35
        };

        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        const minValue = Math.min(...visibleValues) - (currentGrowthType === "weight" ? 0.5 : 2);
        const maxValue = Math.max(...visibleValues) + (currentGrowthType === "weight" ? 0.5 : 2);
        const range = maxValue - minValue || 1;

        // Horizontal grid lines
        context.strokeStyle = gridColor;
        context.lineWidth = 1;

        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartHeight / 4) * i;

            context.beginPath();
            context.moveTo(padding.left, y);
            context.lineTo(width - padding.right, y);
            context.stroke();
        }

        // Chart points
        const points = visibleValues.map(function (value, index) {
            return {
                x: padding.left +
                    (visibleValues.length === 1
                        ? chartWidth / 2
                        : (chartWidth / (visibleValues.length - 1)) * index),

                y: padding.top +
                    chartHeight -
                    ((value - minValue) / range) * chartHeight
            };
        });

        // Line
        context.beginPath();

        points.forEach(function (point, index) {
            if (index === 0) {
                context.moveTo(point.x, point.y);
            } else {
                context.lineTo(point.x, point.y);
            }
        });

        context.strokeStyle = lineColor;
        context.lineWidth = 3;
        context.lineJoin = "round";
        context.lineCap = "round";
        context.stroke();

        // Area fill
        if (points.length > 1) {
            const gradient = context.createLinearGradient(
                0, padding.top, 0, height
            );

            gradient.addColorStop(0, "rgba(74, 155, 120, 0.20)");
            gradient.addColorStop(1, "rgba(74, 155, 120, 0)");

            context.beginPath();
            context.moveTo(points[0].x, height - padding.bottom);

            points.forEach(function (point) {
                context.lineTo(point.x, point.y);
            });

            context.lineTo(
                points[points.length - 1].x,
                height - padding.bottom
            );

            context.closePath();
            context.fillStyle = gradient;
            context.fill();
        }

        // Data points
        points.forEach(function (point) {
            context.beginPath();
            context.arc(point.x, point.y, 4, 0, Math.PI * 2);
            context.fillStyle = lineColor;
            context.fill();

            context.beginPath();
            context.arc(point.x, point.y, 7, 0, Math.PI * 2);
            context.strokeStyle = isDark ? "#263744" : "#FFFFFF";
            context.lineWidth = 2;
            context.stroke();
        });

        // Month labels
        context.fillStyle = textColor;
        context.font = "11px Nunito Sans";
        context.textAlign = "center";

        visibleLabels.forEach(function (label, index) {
            const x = padding.left +
                (visibleLabels.length === 1
                    ? chartWidth / 2
                    : (chartWidth / (visibleLabels.length - 1)) * index);

            context.fillText(
                label.substring(0, 3),
                x,
                height - 8
            );
        });

        if (chartTitle) {
            chartTitle.textContent =
                currentGrowthType === "weight"
                    ? "Weight Progress (kg)"
                    : "Height Progress (cm)";
        }
    }


    // WEIGHT / HEIGHT TABS
    growthTabs.forEach(function (button) {
        button.addEventListener("click", function () {
            growthTabs.forEach(function (tab) {
                tab.classList.remove("active");
            });

            this.classList.add("active");
            currentGrowthType = this.dataset.growth;

            drawGrowthChart();
        });
    });


    // DATE RANGE FILTER
    if (growthPeriod) {
        growthPeriod.addEventListener("change", drawGrowthChart);
    }

    drawGrowthChart();

    // Redraw when browser window changes size
    window.addEventListener("resize", drawGrowthChart);

    // Redraw after theme changes
    const themeObserver = new MutationObserver(function () {
        drawGrowthChart();
    });

    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
    });

});

/* =========================================
   MY APPOINTMENTS PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const apptList = document.getElementById("lbApptList");

    // Run only on My Appointments page
    if (!apptList) return;

    const cards = Array.from(
        apptList.querySelectorAll(".lb-appt-card")
    );

    const filters = document.querySelectorAll(
        "#lbApptFilters button"
    );

    const searchInput = document.getElementById("lbApptSearch");
    const childSelect = document.getElementById("lbApptChildSelect");
    const childName = document.getElementById("lbApptChildName");

    const emptyMessage = document.getElementById("lbApptEmpty");
    const resultCount = document.getElementById("lbApptResultCount");

    const detailsModal = document.getElementById("lbApptDetailsModal");
    const rescheduleModal = document.getElementById("lbApptRescheduleModal");
    const cancelModal = document.getElementById("lbApptCancelModal");

    const modalInfo = document.getElementById("lbApptModalInfo");
    const rescheduleForm = document.getElementById("lbApptRescheduleForm");

    const toast = document.getElementById("lbApptToast");

    let activeFilter = "all";
    let selectedCard = null;
    let toastTimeout;


    // DATE HELPERS
    function getCardDate(card) {
        const dateBox = card.querySelector(".lb-appt-date-box");

        const month = dateBox.querySelector("span").textContent.trim();
        const day = Number(dateBox.querySelector("strong").textContent.trim());
        const year = Number(dateBox.querySelector("small").textContent.trim());

        const monthIndex = new Date(`${month} 1, ${year}`).getMonth();

        return new Date(year, monthIndex, day);
    }

    function formatDate(date) {
        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    function formatShortDate(date) {
        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function getCardDetails(card) {
        return {
            title: card.querySelector(".lb-appt-card-main h4").textContent.trim(),
            doctor: card.querySelector(".lb-appt-meta span:nth-child(1)").textContent
                .replace(/.*Dr\./, "Dr.")
                .trim(),
            time: card.querySelector(".lb-appt-meta span:nth-child(2)").textContent
                .replace("", "")
                .trim(),
            location: card.querySelector(".lb-appt-meta span:nth-child(3)").textContent.trim(),
            child: card.dataset.child === "diya" ? "Diya Sharma" : "Aarav Sharma",
            status: card.dataset.status
        };
    }


    // FILTER AND SEARCH
    function filterAppointments() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedChild = childSelect.value;

        let visibleCount = 0;

        cards.forEach(function (card) {
            const statusMatch =
                activeFilter === "all" ||
                card.dataset.status === activeFilter;

            const childMatch =
                card.dataset.child === selectedChild;

            const searchMatch =
                card.dataset.search.toLowerCase().includes(searchTerm) ||
                card.querySelector(".lb-appt-card-main h4")
                    .textContent.toLowerCase().includes(searchTerm);

            const showCard = statusMatch && childMatch && searchMatch;

            card.hidden = !showCard;

            if (showCard) visibleCount++;
        });

        emptyMessage.classList.toggle("show", visibleCount === 0);

        resultCount.textContent =
            `Showing ${visibleCount} appointment${visibleCount !== 1 ? "s" : ""}`;

        updateSummary();
        renderCalendar();
    }

    filters.forEach(function (button) {
        button.addEventListener("click", function () {
            filters.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");
            activeFilter = this.dataset.filter;

            filterAppointments();
        });
    });

    searchInput.addEventListener("input", filterAppointments);

    childSelect.addEventListener("change", function () {
        childName.textContent =
            this.value === "diya" ? "Diya Sharma" : "Aarav Sharma";

        filterAppointments();
    });


    // UPDATE SUMMARY COUNTS
    function updateSummary() {
        const selectedChild = childSelect.value;

        const childCards = cards.filter(function (card) {
            return card.dataset.child === selectedChild;
        });

        const upcoming = childCards.filter(
            card => card.dataset.status === "upcoming"
        ).length;

        const completed = childCards.filter(
            card => card.dataset.status === "completed"
        ).length;

        const cancelled = childCards.filter(
            card => card.dataset.status === "cancelled"
        ).length;

        document.getElementById("lbApptUpcomingCount").textContent =
            String(upcoming).padStart(2, "0");

        document.getElementById("lbApptCompletedCount").textContent =
            String(completed).padStart(2, "0");

        document.getElementById("lbApptCancelledCount").textContent =
            String(cancelled).padStart(2, "0");
    }


    // MODAL HELPERS
    function openModal(modal) {
        document.querySelectorAll(".lb-appt-modal-overlay").forEach(function (item) {
            item.classList.remove("show");
        });

        modal.classList.add("show");
    }

    function closeModals() {
        document.querySelectorAll(".lb-appt-modal-overlay").forEach(function (item) {
            item.classList.remove("show");
        });

        selectedCard = null;
    }

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
        button.addEventListener("click", closeModals);
    });

    document.querySelectorAll(".lb-appt-modal-overlay").forEach(function (overlay) {
        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) closeModals();
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeModals();
    });


    // VIEW DETAILS
    function showAppointmentDetails(card) {
        const details = getCardDetails(card);
        const date = getCardDate(card);

        modalInfo.innerHTML = `
            <p><i class="fa-solid fa-stethoscope"></i>
                <strong>Service</strong> ${details.title}
            </p>
            <p><i class="fa-solid fa-user-doctor"></i>
                <strong>Doctor</strong> ${details.doctor}
            </p>
            <p><i class="fa-regular fa-calendar"></i>
                <strong>Date</strong> ${formatDate(date)}
            </p>
            <p><i class="fa-regular fa-clock"></i>
                <strong>Time</strong> ${details.time}
            </p>
            <p><i class="fa-solid fa-location-dot"></i>
                <strong>Location</strong> ${details.location}
            </p>
            <p><i class="fa-solid fa-child"></i>
                <strong>Child</strong> ${details.child}
            </p>
            <p><i class="fa-solid fa-circle-info"></i>
                <strong>Status</strong> ${details.status}
            </p>
        `;

        openModal(detailsModal);
    }


    // RESCHEDULE
    function openReschedule(card) {
        selectedCard = card;

        const currentDate = getCardDate(card);
        const dateInput = document.getElementById("lbRescheduleDate");

        dateInput.value =
            currentDate.getFullYear() + "-" +
            String(currentDate.getMonth() + 1).padStart(2, "0") + "-" +
            String(currentDate.getDate()).padStart(2, "0");

        document.getElementById("lbRescheduleCardId").value =
            cards.indexOf(card);

        openModal(rescheduleModal);
    }

    rescheduleForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!selectedCard) return;

        const dateValue = document.getElementById("lbRescheduleDate").value;
        const timeValue = document.getElementById("lbRescheduleTime").value;

        if (!dateValue || !timeValue) return;

        const [year, month, day] = dateValue.split("-").map(Number);
        const newDate = new Date(year, month - 1, day);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (newDate < today) {
            showToast("Please choose a future date.");
            return;
        }

        updateCardDate(selectedCard, newDate, timeValue);

        closeModals();
        filterAppointments();
        showToast("Appointment date updated in this demo.");
    });


    // UPDATE APPOINTMENT CARD DATE
    function updateCardDate(card, date, time) {
        const dateBox = card.querySelector(".lb-appt-date-box");

        dateBox.querySelector("span").textContent =
            date.toLocaleDateString("en-US", { month: "short" }).toUpperCase();

        dateBox.querySelector("strong").textContent =
            String(date.getDate()).padStart(2, "0");

        dateBox.querySelector("small").textContent = date.getFullYear();

        const timeElement = card.querySelector(".lb-appt-meta span:nth-child(2)");

        timeElement.innerHTML =
            '<i class="fa-regular fa-clock"></i> ' + time;

        updateTimeline();
    }


    // CANCEL APPOINTMENT
    function openCancel(card) {
        selectedCard = card;
        openModal(cancelModal);
    }

    document.getElementById("lbApptConfirmCancel")
        .addEventListener("click", function () {

            if (!selectedCard) return;

            selectedCard.dataset.status = "cancelled";

            const status = selectedCard.querySelector(".lb-appt-status");

            status.textContent = "Cancelled";
            status.className = "lb-appt-status cancelled";

            const dateBox = selectedCard.querySelector(".lb-appt-date-box");
            dateBox.classList.add("cancelled-date");

            const actions = selectedCard.querySelector(".lb-appt-actions");
            actions.querySelectorAll(
                '[data-action="reschedule"], [data-action="cancel"]'
            ).forEach(button => button.remove());

            closeModals();
            filterAppointments();
            showToast("Appointment cancelled in this demo.");
        });


    // APPOINTMENT CARD ACTIONS
    apptList.addEventListener("click", function (event) {
        const button = event.target.closest("[data-action]");

        if (!button) return;

        const card = button.closest(".lb-appt-card");
        if (!card) return;

        const action = button.dataset.action;

        if (action === "view") {
            showAppointmentDetails(card);
        }

        if (action === "reschedule") {
            openReschedule(card);
        }

        if (action === "cancel") {
            openCancel(card);
        }
    });


    // CALENDAR
    const calendar = document.getElementById("lbApptCalendar");
    const monthTitle = document.getElementById("lbApptMonthTitle");
    const selectedDateText = document.getElementById("lbApptSelectedDate");

    let calendarMonth = new Date(2026, 11, 1);
    let selectedDate = null;

    const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    function getAppointmentDates() {
        const selectedChild = childSelect.value;

        return cards
            .filter(card =>
                card.dataset.child === selectedChild &&
                card.dataset.status === "upcoming"
            )
            .map(getCardDate);
    }

    function sameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getDate() === date2.getDate();
    }

    function renderCalendar() {
        calendar.innerHTML = "";

        monthTitle.textContent = calendarMonth.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

        weekdayNames.forEach(function (day) {
            const heading = document.createElement("span");
            heading.className = "lb-appt-calendar-day-name";
            heading.textContent = day;
            calendar.appendChild(heading);
        });

        const year = calendarMonth.getFullYear();
        const month = calendarMonth.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const appointmentDates = getAppointmentDates();

        for (let i = 0; i < firstDay; i++) {
            const blank = document.createElement("span");
            calendar.appendChild(blank);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "lb-appt-calendar-day";
            button.textContent = day;

            const hasAppointment = appointmentDates.some(
                appointmentDate => sameDay(date, appointmentDate)
            );

            if (hasAppointment) {
                button.classList.add("has-appointment");
            }

            if (selectedDate && sameDay(date, selectedDate)) {
                button.classList.add("selected");
            }

            if (sameDay(date, new Date(2026, 10, 30))) {
                button.classList.add("today");
            }

            button.addEventListener("click", function () {
                selectedDate = date;
                renderCalendar();
                showSelectedDateAppointments(date);
            });

            calendar.appendChild(button);
        }
    }


    // SELECTED DATE APPOINTMENT DETAILS
    function showSelectedDateAppointments(date) {
        const selectedChild = childSelect.value;

        const matchingAppointments = cards.filter(function (card) {
            return card.dataset.child === selectedChild &&
                card.dataset.status === "upcoming" &&
                sameDay(getCardDate(card), date);
        });

        if (matchingAppointments.length) {
            const names = matchingAppointments.map(function (card) {
                return card.querySelector(".lb-appt-card-main h4").textContent;
            });

            selectedDateText.innerHTML =
                `<i class="fa-regular fa-calendar-check"></i>
                <span><strong>${formatDate(date)}</strong> – ${names.join(", ")}</span>`;
        } else {
            selectedDateText.innerHTML =
                `<i class="fa-regular fa-calendar"></i>
                <span>No upcoming appointments on ${formatShortDate(date)}.</span>`;
        }
    }


    // MONTH NAVIGATION
    document.getElementById("lbApptPrevMonth")
        .addEventListener("click", function () {
            calendarMonth.setMonth(calendarMonth.getMonth() - 1);
            renderCalendar();
        });

    document.getElementById("lbApptNextMonth")
        .addEventListener("click", function () {
            calendarMonth.setMonth(calendarMonth.getMonth() + 1);
            renderCalendar();
        });


    // UPDATE TIMELINE FROM UPCOMING CARDS
    function updateTimeline() {
        const timeline = document.querySelector(".lb-appt-timeline");
        if (!timeline) return;

        const selectedChild = childSelect.value;

        const upcomingCards = cards
            .filter(card =>
                card.dataset.child === selectedChild &&
                card.dataset.status === "upcoming"
            )
            .sort((a, b) => getCardDate(a) - getCardDate(b));

        timeline.innerHTML = "";

        upcomingCards.slice(0, 4).forEach(function (card) {
            const date = getCardDate(card);
            const details = getCardDetails(card);

            const item = document.createElement("div");
            item.className = "lb-appt-timeline-item";

            item.innerHTML = `
                <div class="lb-appt-timeline-date">
                    <strong>${String(date.getDate()).padStart(2, "0")}</strong>
                    <span>${date.toLocaleDateString("en-US", { month: "short" }).toUpperCase()}</span>
                </div>
                <div class="lb-appt-timeline-content">
                    <h5>${details.title}</h5>
                    <p>${details.doctor}</p>
                    <span><i class="fa-regular fa-clock"></i> ${details.time}</span>
                </div>
            `;

            timeline.appendChild(item);
        });

        if (!upcomingCards.length) {
            timeline.innerHTML =
                '<p class="lb-appt-form-description">No upcoming visits scheduled.</p>';
        }
    }


    // TOAST MESSAGE
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(function () {
            toast.classList.remove("show");
        }, 2800);
    }


    // INITIALIZE
    updateSummary();
    renderCalendar();
    updateTimeline();


    // UPDATE CALENDAR AFTER THEME CHANGE
    const themeObserver = new MutationObserver(function () {
        renderCalendar();
    });

    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
    });

});


document.addEventListener("DOMContentLoaded", function () {

    // VACCINE STATUS FILTER

    const filter = document.getElementById("vtrackerFilter");
    const vaccineItems = document.querySelectorAll(".lb-vtracker-vaccine-item");

    if (filter) {
        filter.addEventListener("change", function () {

            const selected = this.value;

            vaccineItems.forEach(item => {
                const status = item.dataset.status;

                item.classList.toggle(
                    "is-hidden",
                    selected !== "all" && selected !== status
                );
            });

        });
    }

    // CHILD SELECTOR - SAMPLE PROFILE SWITCH

    const childSelect = document.getElementById("vtrackerChild");

    if (childSelect) {
        childSelect.addEventListener("change", function () {

            const name = document.getElementById("vtrackerChildName");
            const age = document.getElementById("vtrackerChildAge");

            if (this.value === "diya") {
                name.textContent = "Diya Sharma";
                age.innerHTML = "1 Year 2 Months <span>•</span> Female";
            } else {
                name.textContent = "Aarav Sharma";
                age.innerHTML = "2 Years 4 Months <span>•</span> Male";
            }

            // Demo UI only: real child-specific records need backend data.
        });
    }

});


document.addEventListener("DOMContentLoaded", function () {

    const chartTabs = document.querySelectorAll(".lb-growth-tab");
    const chartLabel = document.getElementById("lbGrowthChartLabel");
    const chartValue = document.getElementById("lbGrowthChartValue");
    const chartLine = document.getElementById("lbGrowthChartLine");
    const chartArea = document.getElementById("lbGrowthChartArea");
    const chartPoints = document.getElementById("lbGrowthChartPoints");
    const yAxis = document.getElementById("lbGrowthYAxis");
    const xAxis = document.getElementById("lbGrowthXAxis");

    const growthCharts = {
        weight: {
            label: "Weight History",
            value: "12.4 kg",
            yLabels: ["14 kg", "12 kg", "10 kg", "8 kg"],
            xLabels: ["Jan", "Mar", "May", "Aug", "Nov"],
            points: [[0, 180], [150, 150], [300, 115], [450, 80], [600, 45]]
        },

        height: {
            label: "Height History",
            value: "88 cm",
            yLabels: ["95 cm", "85 cm", "75 cm", "65 cm"],
            xLabels: ["Jan", "Mar", "May", "Aug", "Nov"],
            points: [[0, 185], [150, 155], [300, 120], [450, 85], [600, 40]]
        }
    };

    function updateGrowthChart(type) {

        const data = growthCharts[type];
        if (!data) return;

        chartLabel.textContent = data.label;
        chartValue.textContent = data.value;

        yAxis.innerHTML = data.yLabels
            .map(label => `<span>${label}</span>`)
            .join("");

        xAxis.innerHTML = data.xLabels
            .map(label => `<span>${label}</span>`)
            .join("");

        const pointString = data.points
            .map(point => point.join(","))
            .join(" ");

        chartLine.setAttribute("points", pointString);

        const first = data.points[0];
        const last = data.points[data.points.length - 1];

        chartArea.setAttribute(
            "d",
            `M${pointString.replaceAll(" ", " L")} L${last[0]} 230 L${first[0]} 230 Z`
        );

        chartPoints.innerHTML = data.points
            .map(point => `<circle cx="${point[0]}" cy="${point[1]}" r="5"/>`)
            .join("");
    }

    chartTabs.forEach(tab => {
        tab.addEventListener("click", function () {

            chartTabs.forEach(item => item.classList.remove("active"));
            this.classList.add("active");

            updateGrowthChart(this.dataset.chart);

        });
    });


    // RECENT RECORDS FILTER

    const periodSelect = document.getElementById("lbGrowthPeriod");

    if (periodSelect) {
        periodSelect.addEventListener("change", function () {

            const activeChart = document.querySelector(".lb-growth-tab.active");
            const type = activeChart ? activeChart.dataset.chart : "weight";

            if (this.value === "recent") {
                chartValue.textContent = type === "weight" ? "12.4 kg" : "88 cm";
                xAxis.innerHTML = `
                    <span>May</span>
                    <span>Jun</span>
                    <span>Aug</span>
                    <span>Oct</span>
                    <span>Nov</span>
                `;
            } else {
                updateGrowthChart(type);
            }

        });
    }


    // HISTORY YEAR FILTER

    const historyFilter = document.getElementById("lbGrowthHistoryFilter");
    const historyRows = document.querySelectorAll("#lbGrowthHistoryBody tr");
    const historyEmpty = document.getElementById("lbGrowthHistoryEmpty");

    if (historyFilter) {
        historyFilter.addEventListener("change", function () {

            let visibleCount = 0;

            historyRows.forEach(row => {
                const show = this.value === "all" ||
                    row.dataset.year === this.value;

                row.style.display = show ? "" : "none";

                if (show) visibleCount++;
            });

            historyEmpty.hidden = visibleCount !== 0;

        });
    }


    // RECORD DETAILS MODAL

    const records = [
        {
            date: "November 20, 2026",
            age: "2 Years 4 Months",
            height: "88 cm",
            weight: "12.4 kg",
            doctor: "Dr. Ananya Sharma"
        },
        {
            date: "August 15, 2026",
            age: "2 Years 1 Month",
            height: "86 cm",
            weight: "11.8 kg",
            doctor: "Dr. Ananya Sharma"
        },
        {
            date: "May 10, 2026",
            age: "1 Year 10 Months",
            height: "84 cm",
            weight: "11.2 kg",
            doctor: "Dr. Priya Nair"
        },
        {
            date: "December 12, 2025",
            age: "1 Year 5 Months",
            height: "81 cm",
            weight: "10.3 kg",
            doctor: "Dr. Priya Nair"
        }
    ];

    const modal = document.getElementById("lbGrowthModal");
    const modalDetails = document.getElementById("lbGrowthModalDetails");

    document.querySelectorAll(".lb-growth-view-btn").forEach(button => {

        button.addEventListener("click", function () {

            const record = records[Number(this.dataset.record)];

            if (!record || !modal || !modalDetails) return;

            modalDetails.innerHTML = `
                <div class="lb-growth-modal-row">
                    <span>Date</span><strong>${record.date}</strong>
                </div>
                <div class="lb-growth-modal-row">
                    <span>Child's Age</span><strong>${record.age}</strong>
                </div>
                <div class="lb-growth-modal-row">
                    <span>Height</span><strong>${record.height}</strong>
                </div>
                <div class="lb-growth-modal-row">
                    <span>Weight</span><strong>${record.weight}</strong>
                </div>
                <div class="lb-growth-modal-row">
                    <span>Recorded By</span><strong>${record.doctor}</strong>
                </div>
            `;

            modal.classList.add("show");
        });

    });

    function closeGrowthModal() {
        if (modal) modal.classList.remove("show");
    }

    document.getElementById("lbGrowthModalClose")
        ?.addEventListener("click", closeGrowthModal);

    document.getElementById("lbGrowthModalDone")
        ?.addEventListener("click", closeGrowthModal);

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) closeGrowthModal();
        });
    }

});


document.addEventListener("DOMContentLoaded", function () {

    const healthPage = document.querySelector(".lb-health-page");
    if (!healthPage) return;

    // CHILD SELECTOR
    const childSelect = document.getElementById("lbHealthChild");

    if (childSelect) {
        childSelect.addEventListener("change", function () {

            const isAarav = this.value === "aarav";

            document.getElementById("lbHealthChildName").textContent =
                isAarav ? "Aarav Sharma" : "Diya Sharma";

            document.getElementById("lbHealthChildAge").textContent =
                isAarav ? "2 Years 4 Months · Male" : "1 Year 2 Months · Female";

            document.getElementById("lbHealthAllergy").textContent =
                "No allergy information added in this demo profile.";

        });
    }


    // SEARCH AND CATEGORY FILTER
    const searchInput = document.getElementById("lbHealthSearch");
    const categorySelect = document.getElementById("lbHealthCategory");
    const recordItems = document.querySelectorAll(".lb-health-record-item");
    const emptyState = document.getElementById("lbHealthEmpty");
    const recordCount = document.getElementById("lbHealthRecordCount");

    function filterHealthRecords() {

        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedCategory = categorySelect.value;

        let visibleCount = 0;

        recordItems.forEach(item => {

            const searchData = item.dataset.search.toLowerCase();
            const category = item.dataset.category;

            const matchesSearch = searchData.includes(searchTerm);
            const matchesCategory =
                selectedCategory === "all" || category === selectedCategory;

            const show = matchesSearch && matchesCategory;

            item.style.display = show ? "flex" : "none";

            if (show) visibleCount++;

        });

        recordCount.textContent = visibleCount + " Records";
        emptyState.hidden = visibleCount !== 0;
    }

    searchInput?.addEventListener("input", filterHealthRecords);
    categorySelect?.addEventListener("change", filterHealthRecords);


    // MODAL DETAILS
    const healthRecords = [
        {
            title: "General Health Checkup",
            date: "November 20, 2026",
            category: "Consultation",
            doctor: "Dr. Ananya Sharma",
            description: "Sample consultation record. Please refer to the original clinic record for actual examination notes."
        },
        {
            title: "Consultation Prescription",
            date: "October 15, 2026",
            category: "Prescription",
            doctor: "Dr. Priya Nair",
            description: "Sample prescription entry. Actual medication names, dosage and instructions must be taken from the signed prescription."
        },
        {
            title: "Laboratory Report",
            date: "September 08, 2026",
            category: "Lab Report",
            doctor: "Sample Diagnostic Center",
            description: "Demo report entry. No laboratory values or medical interpretation are included."
        },
        {
            title: "Nutrition Consultation",
            date: "August 15, 2026",
            category: "Consultation",
            doctor: "Dr. Priya Nair",
            description: "Sample nutrition consultation record. Refer to the clinician's original notes for personalized guidance."
        },
        {
            title: "Previous Consultation Prescription",
            date: "July 12, 2026",
            category: "Prescription",
            doctor: "Dr. Ananya Sharma",
            description: "Sample prescription entry. Check the original document for actual treatment instructions."
        }
    ];

    const modal = document.getElementById("lbHealthModal");
    const modalTitle = document.getElementById("lbHealthModalTitle");
    const modalBody = document.getElementById("lbHealthModalBody");

    function openHealthModal(title, details) {

        modalTitle.textContent = title;

        modalBody.innerHTML = details;

        modal.classList.add("show");
    }

    document.querySelectorAll(".lb-health-view-btn").forEach(button => {

        button.addEventListener("click", function () {

            const record = healthRecords[Number(this.dataset.record)];

            if (!record) return;

            openHealthModal(
                record.title,
                `
                    <div class="lb-health-modal-row">
                        <span>Record Type</span>
                        <strong>${record.category}</strong>
                    </div>

                    <div class="lb-health-modal-row">
                        <span>Date</span>
                        <strong>${record.date}</strong>
                    </div>

                    <div class="lb-health-modal-row">
                        <span>Recorded By</span>
                        <strong>${record.doctor}</strong>
                    </div>

                    <div class="lb-health-modal-note">
                        ${record.description}
                    </div>
                `
            );

        });

    });


    // DOCUMENT PREVIEW
    document.querySelectorAll(".lb-health-document-btn").forEach(button => {

        button.addEventListener("click", function () {

            const documentName = this.dataset.document;

            openHealthModal(
                documentName,
                `
                    <div class="lb-health-modal-note">
                        This is a sample document preview entry.
                        Connect the actual PDF or medical document file
                        to enable viewing and downloading.
                    </div>
                `
            );

        });

    });


    // CLOSE MODAL
    function closeHealthModal() {
        modal.classList.remove("show");
    }

    document.getElementById("lbHealthModalClose")
        ?.addEventListener("click", closeHealthModal);

    document.getElementById("lbHealthModalDone")
        ?.addEventListener("click", closeHealthModal);

    modal?.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeHealthModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("show")) {
            closeHealthModal();
        }
    });

});


document.addEventListener("DOMContentLoaded", function () {

    const paymentsPage = document.querySelector(".lb-payments-page");
    if (!paymentsPage) return;

    // PAYMENT HISTORY SEARCH AND FILTER
    const searchInput = document.getElementById("lbPaySearch");
    const statusFilter = document.getElementById("lbPayStatusFilter");
    const paymentRows = document.querySelectorAll("#lbPayHistoryBody tr");
    const emptyState = document.getElementById("lbPayEmpty");
    const historyCount = document.getElementById("lbPayHistoryCount");

    function filterPayments() {

        const search = searchInput.value.toLowerCase().trim();
        const status = statusFilter.value;
        let visible = 0;

        paymentRows.forEach(row => {

            const searchText = row.dataset.search.toLowerCase();
            const rowStatus = row.dataset.status;

            const matchesSearch = searchText.includes(search);
            const matchesStatus = status === "all" || status === rowStatus;

            const show = matchesSearch && matchesStatus;

            row.style.display = show ? "" : "none";

            if (show) visible++;
        });

        historyCount.textContent = visible + " Transactions";
        emptyState.hidden = visible !== 0;
    }

    searchInput.addEventListener("input", filterPayments);
    statusFilter.addEventListener("change", filterPayments);


    // PAYMENT DETAILS MODAL
    const paymentData = [
        {
            id: "#LB20261120",
            description: "General Health Checkup",
            date: "November 20, 2026",
            method: "UPI",
            amount: "₹1,200",
            status: "Completed"
        },
        {
            id: "#LB20261015",
            description: "Nutrition Consultation",
            date: "October 15, 2026",
            method: "Card",
            amount: "₹900",
            status: "Completed"
        },
        {
            id: "#LB20260908",
            description: "Vaccination Follow-up",
            date: "September 08, 2026",
            method: "Net Banking",
            amount: "₹1,400",
            status: "Completed"
        },
        {
            id: "#LB20261205",
            description: "General Health Checkup",
            date: "December 05, 2026",
            method: "UPI",
            amount: "₹1,500",
            status: "Pending"
        }
    ];

    const paymentModal = document.getElementById("lbPayModal");
    const paymentModalTitle = document.getElementById("lbPayModalTitle");
    const paymentModalBody = document.getElementById("lbPayModalBody");

    document.querySelectorAll(".lb-pay-view-btn").forEach(button => {

        button.addEventListener("click", function () {

            const payment = paymentData[Number(this.dataset.payment)];

            if (!payment) return;

            paymentModalTitle.textContent = "Payment Details";

            paymentModalBody.innerHTML = `
                <div class="lb-pay-modal-row">
                    <span>Transaction ID</span>
                    <strong>${payment.id}</strong>
                </div>
                <div class="lb-pay-modal-row">
                    <span>Description</span>
                    <strong>${payment.description}</strong>
                </div>
                <div class="lb-pay-modal-row">
                    <span>Payment Date</span>
                    <strong>${payment.date}</strong>
                </div>
                <div class="lb-pay-modal-row">
                    <span>Payment Method</span>
                    <strong>${payment.method}</strong>
                </div>
                <div class="lb-pay-modal-row">
                    <span>Amount</span>
                    <strong>${payment.amount}</strong>
                </div>
                <div class="lb-pay-modal-row">
                    <span>Status</span>
                    <strong>${payment.status}</strong>
                </div>
            `;

            paymentModal.classList.add("show");
        });
    });


    // MODAL CLOSE
    function closePaymentModal() {
        paymentModal.classList.remove("show");
    }

    document.getElementById("lbPayModalClose")
        .addEventListener("click", closePaymentModal);

    document.getElementById("lbPayModalDone")
        .addEventListener("click", closePaymentModal);

    paymentModal.addEventListener("click", function (event) {
        if (event.target === paymentModal) closePaymentModal();
    });


    // TOAST
    const toast = document.getElementById("lbPayToast");
    const toastMessage = document.getElementById("lbPayToastMessage");
    let toastTimer;

    function showPaymentToast(message) {

        toastMessage.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);
    }


    // PAY NOW - DEMO ONLY
    document.getElementById("lbPayNowBtn")
        .addEventListener("click", function () {

            showPaymentToast(
                "Demo only. Connect a secure payment gateway to accept payments."
            );

        });


    // PAYMENT PREFERENCE MODAL
    const preferenceModal = document.getElementById("lbPayPreferenceModal");

    document.getElementById("lbPayMethodBtn")
        .addEventListener("click", function () {
            preferenceModal.classList.add("show");
        });

    document.getElementById("lbPayPreferenceClose")
        .addEventListener("click", function () {
            preferenceModal.classList.remove("show");
        });

    document.getElementById("lbPayPreferenceSave")
        .addEventListener("click", function () {

            const selected = document.querySelector(
                'input[name="lbPayPreference"]:checked'
            );

            if (!selected) return;

            const methodName = selected.value;

            document.querySelector(".lb-pay-method-info h5").textContent =
                methodName + " Payment";

            preferenceModal.classList.remove("show");

            showPaymentToast("Payment preference updated.");
        });


    // BILLING DETAILS MODAL
    const billingModal = document.getElementById("lbPayBillingModal");

    document.getElementById("lbPayBillingBtn")
        .addEventListener("click", function () {
            billingModal.classList.add("show");
        });

    document.getElementById("lbPayBillingClose")
        .addEventListener("click", function () {
            billingModal.classList.remove("show");
        });


    // SAVE BILLING DETAILS
    document.getElementById("lbPayBillingForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("lbPayParentName").value.trim();
            const email = document.getElementById("lbPayEmail").value.trim();
            const phone = document.getElementById("lbPayPhone").value.trim();

            if (!name || !email || !phone) return;

            const billingDetails =
                document.querySelectorAll(".lb-pay-billing-details strong");

            billingDetails[0].textContent = name;
            billingDetails[1].textContent = email;
            billingDetails[2].textContent = phone;

            billingModal.classList.remove("show");

            showPaymentToast("Billing details updated for this demo.");
        });


    // CLOSE MODALS ON ESCAPE
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            document.querySelectorAll(".lb-pay-modal.show")
                .forEach(modal => modal.classList.remove("show"));
        }

    });

});
