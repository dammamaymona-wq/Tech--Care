// بيانات الفنيين لأجهزة الكمبيوتر
const technicians = [
  { id: 1, name: "Mohammad Saleh", job: "Senior PC Technician", initials: "MS", services: [1, 2, 3], availability: ["09:00", "10:30", "14:00"], rating: 4.8 },
  { id: 2, name: "Lina Haddad", job: "Hardware Specialist", initials: "LH", services: [2, 4, 9], availability: ["11:00", "13:00", "16:00"], rating: 4.6 },
  { id: 3, name: "Omar Nasser", job: "Software & Security", initials: "ON", services: [1, 3, 5, 8], availability: ["09:30", "12:00", "15:30"], rating: 4.7 },
  { id: 4, name: "Sara Khalil", job: "Data Recovery Expert", initials: "SK", services: [4], availability: ["10:00", "14:30"], rating: 4.9 },
  { id: 5, name: "Yousef Amin", job: "Network Engineer", initials: "YA", services: [8], availability: ["09:00", "11:30", "17:00"], rating: 4.5 },
  { id: 6, name: "Maya Fares", job: "System Optimizer", initials: "MF", services: [1, 3, 5], availability: ["10:00", "12:30", "15:00"], rating: 4.6 },
  { id: 7, name: "Khaled Omar", job: "Hardware & Display", initials: "KO", services: [2, 9], availability: ["09:15", "13:45", "16:30"], rating: 4.4 },
  { id: 8, name: "Rana Issa", job: "Battery & Power Specialist", initials: "RI", services: [10, 2], availability: ["10:30", "14:00", "18:00"], rating: 4.7 },
  { id: 9, name: "Adel Mansour", job: "Cooling Systems", initials: "AM", services: [7, 2], availability: ["09:45", "12:15", "16:15"], rating: 4.3 },
  { id: 10, name: "Nadia Zaki", job: "Data & Security", initials: "NZ", services: [4, 5, 3], availability: ["11:00", "13:30", "15:45"], rating: 4.8 }
];

let selectedService = 1;

const techGrid = document.getElementById("techGrid");
const serviceItems = document.querySelectorAll(".service-item");

// دالة عرض الفنيين حسب الخدمة
function renderTechs(serviceId) {
  techGrid.innerHTML = "";

  // فلترة الفنيين حسب الخدمة المختارة
  let filtered = [];
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].services.indexOf(+serviceId) !== -1) {
      filtered.push(technicians[i]);
    }
  }

  // إذا ما في فنيين
  if (filtered.length === 0) {
    techGrid.innerHTML = '<div>No technicians available.</div>';
    return;
  }

  // عرض الفنيين
  for (let i = 0; i < filtered.length; i++) {
    let t = filtered[i];
    
    // إنشاء محتوى الأوقات المتاحة
    let availabilityHTML = "";
    for (let j = 0; j < t.availability.length; j++) {
      availabilityHTML += '<div class="slot free">' + t.availability[j] + '</div>';
    }

    // إنشاء بطاقة الفني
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
      '<div style="font-size:13px; color:gray; margin-top:6px;">Availability</div>' +
      '<div class="availability">' + availabilityHTML + '</div>' +
      '<div class="tech-actions">' +
        '<button onclick="viewDetails(' + t.id + ')" class="btn-details">Details</button>' +
        '<button onclick="openConfirm(' + t.id + ')" class="btn-confirm">Confirm</button>' +
      '</div>';

    techGrid.appendChild(card);
  }
}

// حدث الضغط على الخدمات لاختيار الخدمة وعرض الفنيين
for (let i = 0; i < serviceItems.length; i++) {
  serviceItems[i].addEventListener("click", function() {
    // إزالة تفعيل من الكل
    for (let k = 0; k < serviceItems.length; k++) {
      serviceItems[k].classList.remove("active");
    }
    // تفعيل الخدمة المحددة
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

// فتح نافذة التأكيد للحجز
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

// عند إرسال الفورم (تأكيد الحجز)
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Booking confirmed! We'll contact you soon.");
  closeModal();
});

// عرض تفاصيل الفني عند الضغط على زر التفاصيل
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

// جلب اسم الخدمة من القائمة حسب id
function getServiceName(id) {
  for (let i = 0; i < serviceItems.length; i++) {
    if (serviceItems[i].getAttribute("data-id") === id) {
      return serviceItems[i].textContent.trim();
    }
  }
  return "";
}

// عرض الفنيين مباشرة عند فتح الصفحة
renderTechs(selectedService);
