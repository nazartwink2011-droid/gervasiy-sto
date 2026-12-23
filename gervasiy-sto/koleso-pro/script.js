// 1. Бургер-меню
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

// 2. Живий калькулятор шиномонтажу
const priceTable = {
    sedan: { "R13–R14": 700, "R15–R16": 800, "R17–R18": 950, "R19–R21": 1200 },
    suv:   { "R13–R14": 850, "R15–R16": 950, "R17–R18": 1150, "R19–R21": 1450 }
};

let currentVehicle = "sedan";
let currentRadius = "R15–R16";

const totalPriceEl = document.getElementById("totalPrice");
const summaryTextEl = document.getElementById("calcSummaryText");
const storageCheckbox = document.getElementById("storageCheckbox");

function updateCalc() {
    let total = priceTable[currentVehicle][currentRadius];
    if (storageCheckbox.checked) {
        total += 600;
    }
    const vehicleName = currentVehicle === "sedan" ? "Легкове авто" : "Кросовер / Бус";
    const storageNote = storageCheckbox.checked ? " + зберігання шин" : "";

    totalPriceEl.textContent = `${total} грн`;
    summaryTextEl.textContent = `${vehicleName} • ${currentRadius}${storageNote} (${total} грн)`;
}

document.querySelectorAll("#vehicleOptions .opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("#vehicleOptions .opt-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentVehicle = btn.dataset.vehicle;
        updateCalc();
    });
});

document.querySelectorAll("#radiusOptions .opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("#radiusOptions .opt-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentRadius = btn.dataset.radius;
        updateCalc();
    });
});

storageCheckbox.addEventListener("change", updateCalc);

// 3. Модальне вікно + відправка в Telegram
const modal = document.getElementById("bookingModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");
const clientCarInput = document.getElementById("clientCar");

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
        modal.classList.add("open");
        formSuccess.style.display = "none";
    });
});

document.getElementById("bookCalcBtn").addEventListener("click", () => {
    clientCarInput.value = summaryTextEl.textContent;
    modal.classList.add("open");
    formSuccess.style.display = "none";
});

closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
});

bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const name = document.getElementById("clientName").value;
    const phone = document.getElementById("clientPhone").value;
    const car = clientCarInput.value;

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
            formSuccess.style.display = "block";
            bookingForm.reset();
        } else {
            alert("Помилка: " + (data.error || "Не вдалося відправити"));
        }
    } catch (err) {
        alert("Перевірте відправку на живому сайті Vercel.");
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Підтвердити запис";
    }
});