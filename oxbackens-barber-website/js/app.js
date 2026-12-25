// Oxbackens Barber — frontend booking demo (no backend connected)
const datePicker = document.querySelector("#datePicker");
const timeGrid = document.querySelector("#timeGrid");
const bookingForm = document.querySelector("#bookingForm");
const bookingResult = document.querySelector("#bookingResult");
const menuToggle = document.querySelector("#menuToggle");
const mobileNav = document.querySelector("#mobileNav");

let selectedDate = "";
let selectedTime = "";

const weekdayNames = ["sön", "mån", "tis", "ons", "tor", "fre", "lör"];
const monthNames = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function openingHoursFor(date) {
  // Based on the photographed salon price-list sign:
  // Monday-Friday 10:00-20:00; Saturday-Sunday 11:00-19:00.
  return date.getDay() === 0 || date.getDay() === 6
    ? { start: 11, end: 19 }
    : { start: 10, end: 20 };
}

function renderDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let offset = 0; offset < 14; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "date-option";
    button.innerHTML = `<strong>${weekdayNames[date.getDay()]} ${date.getDate()} ${monthNames[date.getMonth()]}</strong><span>${date.getFullYear()}</span>`;
    button.addEventListener("click", () => {
      selectedDate = dateKey(date);
      selectedTime = "";
      datePicker.querySelectorAll(".date-option").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderTimes();
      bookingResult.classList.remove("show");
    });

    if (!selectedDate) {
      selectedDate = dateKey(date);
      button.classList.add("active");
    }
    datePicker.appendChild(button);
  }
  renderTimes();
}

function renderTimes() {
  timeGrid.innerHTML = "";
  const date = new Date(`${selectedDate}T12:00:00`);
  const hours = openingHoursFor(date);

  for (let hour = hours.start; hour < hours.end; hour += 1) {
    for (const minute of [0, 30]) {
      const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `time-option${selectedTime === time ? " active" : ""}`;
      button.textContent = time;
      button.addEventListener("click", () => {
        selectedTime = time;
        timeGrid.querySelectorAll(".time-option").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        bookingResult.classList.remove("show");
      });
      timeGrid.appendChild(button);
    }
  }
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#customerName").value.trim();
  const phone = document.querySelector("#customerPhone").value.trim();
  const serviceSelect = document.querySelector("#service");
  const service = serviceSelect.value;
  const price = serviceSelect.selectedOptions[0].dataset.price;

  if (!name || !phone || !selectedDate || !selectedTime) {
    bookingResult.textContent = "Fyll i namn och telefonnummer och välj datum samt tid innan du fortsätter.";
    bookingResult.classList.add("show");
    return;
  }

  const [year, month, day] = selectedDate.split("-");
  bookingResult.innerHTML = `<strong>Tack ${escapeHtml(name)}!</strong><br>
    Förhandsvisning av din bokning:<br>
    ${escapeHtml(service)} — ${price} kr<br>
    ${day}/${month}/${year} kl. ${selectedTime} (30 minuter)<br>
    Telefon: ${escapeHtml(phone)}<br><br>
    <strong>Demo:</strong> Ingen riktig bokning har skickats eller sparats. Bokningssystem och Swish kopplas in senare.`;
  bookingResult.classList.add("show");
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Öppna meny");
    menuToggle.textContent = "☰";
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderDates();
