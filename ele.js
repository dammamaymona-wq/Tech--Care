// بيانات الفنيين للكهرباء
const technicians = [
  { id: 1, name: "Ahmad Al-Fares", job: "Senior Electrician", initials: "AF", services: [1, 2, 5], availability: ["09:00", "11:00", "15:00"], rating: 4.9 },
  { id: 2, name: "Dina Mansour", job: "Lighting Specialist", initials: "DM", services: [2, 7], availability: ["10:30", "13:00", "16:30"], rating: 4.7 },
  { id: 3, name: "Khaled Nabil", job: "Circuit Breaker Expert", initials: "KN", services: [3, 5, 6], availability: ["09:15", "12:00", "14:30"], rating: 4.5 },
  { id: 4, name: "Sara Jaber", job: "Outlet & Switch Repair", initials: "SJ", services: [4, 9], availability: ["10:00", "13:30", "16:00"], rating: 4.8 },
  { id: 5, name: "Yousef Karim", job: "Generator Technician", initials: "YK", services: [8, 10], availability: ["09:30", "12:30", "15:45"], rating: 4.6 },
  { id: 6, name: "Mona Saad", job: "Electrical Inspector", initials: "MS", services: [9, 1], availability: ["11:00", "13:00", "17:00"], rating: 4.7 },
  { id: 7, name: "Fadi Zahran", job: "Emergency Electrician", initials: "FZ", services: [10], availability: ["09:00", "14:00", "18:00"], rating: 4.4 },
  { id: 8, name: "Rania Khalil", job: "Ceiling Fan Installer", initials: "RK", services: [7, 4], availability: ["10:15", "13:15", "16:15"], rating: 4.5 },
  { id: 9, name: "Adel Hamdan", job: "Surge Protection Expert", initials: "AH", services: [6, 3], availability: ["09:45", "12:45", "15:30"], rating: 4.3 },
  { id: 10, name: "Nadia Omar", job: "Electrical Panel Specialist", initials: "NO", services: [5], availability: ["11:30", "14:00", "16:45"], rating: 4.6 }
];

let selectedService = 1;

const techGrid = document.getElementById("techGrid");
const serviceItems = document.querySelectorAll(".service-item");

// دالة لعرض الفنيين حسب الخدمة المحددة
function renderTechs(serviceId) {
  techGrid.innerHTML = "";

  // تصفية الفنيين حسب الخدمة
  let filtered = [];
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].services.indexOf(+serviceId) !== -1) {
      filtered.push(technicians[i]);
    }
  }

  if (filtered.length === 0) {
    techGrid.innerHTML = '<div>No technicians available.</div>';
    return;
  }

  // عرض كل فني
  for (let i = 0; i < filtered.length; i++) {
    let t = filtered[i];

    let availabilityHTML = "";
    for (let j = 0; j < t.availability.length; j++) {
      availabilityHTML += '<div class="slot free">' + t.availability[j] + '</div>';
    }

    let card = document.createElement("div");
    card.className = "tech-card";

    card.innerHTML = 
      '<div class="tech-head">' +
        '<div class="tech-avatar">' + t.initials + '</div>' +
        '<div>' +
          '<div class="tech-name">' + t.name + '</div>' +
          '<div class="tech-job">' + t.job + ' · Rating: ' + t.rating + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:13px;color:#D1D5DB;margin-top:6px;">Availability</div>' +
      '<div class="availability">' + availabilityHTML + '</div>' +
      '<div class="tech-actions">' +
        '<button onclick="viewDetails(' + t.id + ')" class="btn-details">Details</button>' +
        '<button onclick="openConfirm(' + t.id + ')" class="btn-confirm">Confirm</button>' +
      '</div>';

    techGrid.appendChild(card);
  }
}

// التعامل مع الضغط على الخدمات لتغيير الفنيين المعروضين
for (let i = 0; i < serviceItems.length; i++) {
  serviceItems[i].addEventListener("click", function() {
    // إزالة تفعيل من كل الخدمات
    for (let k = 0; k < serviceItems.length; k++) {
      serviceItems[k].classList.remove("active");
    }
    // تفعيل الخدمة التي تم الضغط عليها
    this.classList.add("active");

    selectedService = this.getAttribute("data-id");
    renderTechs(selectedService);
  });
}

const modal = document.getElementById("modalBackdrop");
const modalTechInfo = document.getElementById("modalTechInfo");
const techInput = document.getElementById("technician_id");
const serviceInput = document.getElementById("service_id");
const form = document.getElementById("confirmForm");
const cancelBtn = document.getElementById("cancelBtn");

// فتح نافذة تأكيد الحجز
function openConfirm(id) {
  let tech = null;
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].id === id) {
      tech = technicians[i];
      break;
    }
  }
  if (tech) {
    modalTechInfo.textContent = tech.name + " — " + tech.job + " (Service: " + getServiceName(selectedService) + ")";
    techInput.value = id;
    serviceInput.value = selectedService;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
  }
}

// غلق النافذة
function closeModal() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  form.reset();
}

cancelBtn.addEventListener("click", closeModal);
modal.addEventListener("click", function(e) {
  if (e.target === modal) {
    closeModal();
  }
});

// عند تأكيد الحجز
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Booking confirmed! We'll contact you soon.");
  closeModal();
});

// عرض تفاصيل الفني
function viewDetails(id) {
  let tech = null;
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].id === id) {
      tech = technicians[i];
      break;
    }
  }
  if (tech) {
    alert(tech.name + "\n" + tech.job + "\nAvailable: " + tech.availability.join(", "));
  }
}

// جلب اسم الخدمة من القائمة
function getServiceName(id) {
  for (let i = 0; i < serviceItems.length; i++) {
    if (serviceItems[i].getAttribute("data-id") === id) {
      return serviceItems[i].textContent.trim();
    }
  }
  return "";
}

// عرض الفنيين عند بداية الصفحة
renderTechs(selectedService);
