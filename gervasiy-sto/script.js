console.log("Gervasiy STO: скрипти успішно завантажено ✅");

// 1. Мобільне бургер-меню
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

burgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    burgerBtn.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        burgerBtn.textContent = "☰";
    });
});

// 2. Модальне вікно «Записатися на СТО» + відправка в Telegram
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

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("open");
    }
});

bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const name = document.getElementById("clientName").value;
    const phone = document.getElementById("clientPhone").value;
    const car = document.getElementById("clientCar").value;

    submitBtn.disabled = true;
    submitBtn.textContent = "Відправляємо...";
    formSuccess.style.display = "none";

    try {
        const res = await fetch("/api/lead", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, phone, car })
        });
        const data = await res.json();

        if (data.ok) {
            formSuccess.textContent = "✅ Дякуємо! Заявку відправлено майстру в Telegram.";
            formSuccess.style.display = "block";
            bookingForm.reset();
        } else {
            alert("Помилка: " + (data.error || "Не вдалося відправити"));
        }
    } catch (err) {
        alert("Помилка з'єднання. Перевірте на живому сайті Vercel.");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Відправити заявку";
    }
});

// 3. FAQ-акордеон
document.querySelectorAll(".faq-question").forEach((questionBtn) => {
    questionBtn.addEventListener("click", () => {
        const item = questionBtn.parentElement;
        item.classList.toggle("active");
    });
});});