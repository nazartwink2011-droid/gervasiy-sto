console.log("Gervasiy STO: скрипти успішно завантажено ✅");

// 1. Мобільне бургер-меню
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

burgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    burgerBtn.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
});

// Закриваємо меню після кліку на будь-який пункт
navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        burgerBtn.textContent = "☰";
    });
});

// 2. Модальне вікно «Записатися на СТО»
const modal = document.getElementById("bookingModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
        modal.classList.add("open");
        formSuccess.style.display = "none";
    });
});

closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("open");
});

// Закриття кліком на темний фон поза вікном
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("open");
    }
});

// Обробка відправки форми (на Дні 16 підключимо сюди Telegram)
bookingForm.addEventListener("submit", (event) => {
    event.preventDefault(); // щоб сторінка не перезавантажувалась
    formSuccess.style.display = "block";
    bookingForm.reset();
});

// 3. FAQ-акордеон (Часті питання)
document.querySelectorAll(".faq-question").forEach((questionBtn) => {
    questionBtn.addEventListener("click", () => {
        const item = questionBtn.parentElement;
        item.classList.toggle("active");
    });
});