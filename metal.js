// بيانات الفنيين
const technicians = [
  { id: 1, name: "Karim Smith", job: "Welding Specialist", initials: "KS", services: [1], availability: ["09:00", "12:00", "15:00"], rating: 4.7 },
  { id: 2, name: "Rania Steel", job: "Metal Fabrication Expert", initials: "RS", services: [2], availability: ["10:00", "13:30", "16:00"], rating: 4.5 },
  { id: 3, name: "Omar Iron", job: "Structural Metalworker", initials: "OI", services: [3], availability: ["08:30", "11:00", "14:30"], rating: 4.6 },
  { id: 4, name: "Dana Weld", job: "Arc Welding Artist", initials: "DW", services: [4], availability: ["09:30", "12:30", "17:00"], rating: 4.8 },
  { id: 5, name: "Fadi Ironman", job: "Metal Craftsman", initials: "FI", services: [5], availability: ["08:00", "11:30", "15:00"], rating: 4.4 }
];

let selectedService = 1;

const techGrid = document.getElementById("techGrid");
const serviceItems = document.querySelectorAll(".service-item");

const modal = document.getElementById("modalBackdrop");
const modalTechInfo = document.getElementById("modalTechInfo");
const techInput = document.getElementById("technician_id");
const serviceInput = document.getElementById("service_id");
const form = document.getElementById("confirmForm");
const cancelBtn = document.getElementById("cancelBtn");

// دالة عرض الفنيين حسب الخدمة
function renderTechs(serviceId) {
  techGrid.innerHTML = "";

  // ابحث عن الفنيين اللي خدماتهم تشمل الخدمة المختارة
  let filtered = [];
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].services.indexOf(+serviceId) !== -1) {
      filtered.push(technicians[i]);
    }
  }

  // إذا ما في فنيين متوفرين
  if (filtered.length === 0) {
    techGrid.innerHTML = '<div>No technicians available.</div>';
    return;
  }

  // عرض الفنيين
  for (let i = 0; i < filtered.length; i++) {
    let t = filtered[i];
    
    // بناء قائمة الأوقات المتاحة
    let availabilityHTML = "";
    for (let j = 0; j < t.availability.length; j++) {
      availabilityHTML += '<div class="slot free">' + t.availability[j] + '</div>';
    }

    // بناء بطاقة الفني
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
      '<div class="tech-actions" style="margin-top:8px;">' +
        '<button onclick="alert(\'' + t.name + ' - ' + t.job + '\')" class="btn-details">Details</button>' +
        '<button onclick="openConfirm(' + t.id + ')" class="btn-confirm">Confirm</button>' +
      '</div>';

    techGrid.appendChild(card);
  }
}

// حدث الضغط على عنصر خدمة لتغيير الخدمة المختارة وعرض الفنيين
for (let i = 0; i < serviceItems.length; i++) {
  serviceItems[i].addEventListener("click", function() {
    // إزالة التحديد من الكل
    for (let k = 0; k < serviceItems.length; k++) {
      serviceItems[k].classList.remove("active");
    }
    // تفعيل العنصر الحالي
    this.classList.add("active");

    selectedService = this.getAttribute("data-id");
    renderTechs(selectedService);
  });
}

// فتح نافذة تأكيد الحجز
function openConfirm(techId) {
  let tech = null;
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].id === techId) {
      tech = technicians[i];
      break;
    }
  }
  if (!tech) return;

  modalTechInfo.textContent = tech.name + " — " + tech.job + " (Service: " + getServiceName(selectedService) + ")";
  techInput.value = techId;
  serviceInput.value = selectedService;

  modal.style.display = "flex";
  modal.setAttribute("aria-hidden", "false");
}

// إغلاق النافذة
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

// عند تأكيد الحجز (إرسال الفورم)
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Booking confirmed! We'll contact you soon.");
  closeModal();
});

// جلب اسم الخدمة من عنصر الخدمة المختار
function getServiceName(id) {
  for (let i = 0; i < serviceItems.length; i++) {
    if (serviceItems[i].getAttribute("data-id") === id) {
      return serviceItems[i].textContent.trim();
    }
  }
  return "";
}

// عرض الفنيين عند تحميل الصفحة لأول مرة
renderTechs(selectedService);
