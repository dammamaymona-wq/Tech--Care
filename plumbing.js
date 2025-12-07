// بيانات الفنيين
const technicians = [
  { id: 1, name: "Hassan Pipe", job: "Leak Repair Specialist", initials: "HP", services: [1], availability: ["08:00", "11:00", "14:00"], rating: 4.7 },
  { id: 2, name: "Mona Drip", job: "Drain Cleaning Expert", initials: "MD", services: [2], availability: ["09:00", "12:30", "15:30"], rating: 4.6 },
  { id: 3, name: "Sami Faucet", job: "Faucet Installer", initials: "SF", services: [3], availability: ["10:00", "13:00", "16:00"], rating: 4.8 },
  { id: 4, name: "Lina Pipefix", job: "Pipe Replacement", initials: "LP", services: [4], availability: ["09:30", "12:00", "17:00"], rating: 4.9 },
  { id: 5, name: "Faris Water", job: "Water Heater Specialist", initials: "FW", services: [5], availability: ["08:30", "11:30", "15:00"], rating: 4.5 }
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

// دالة لعرض الفنيين حسب الخدمة المختارة
function renderTechs(serviceId) {
  techGrid.innerHTML = "";

  // نبحث عن الفنيين اللي يقدموا الخدمة المطلوبة
  let filteredTechs = [];
  for (let i = 0; i < technicians.length; i++) {
    if (technicians[i].services.indexOf(Number(serviceId)) !== -1) {
      filteredTechs.push(technicians[i]);
    }
  }

  // إذا ما في فنيين للخدمة دي
  if (filteredTechs.length === 0) {
    techGrid.innerHTML = '<div style="color: gray; padding: 18px;">No technicians available.</div>';
    return;
  }

  // عرض كل فني موجود
  for (let i = 0; i < filteredTechs.length; i++) {
    let tech = filteredTechs[i];

    // تجهيز أوقات التوفر
    let availabilityHTML = "";
    for (let j = 0; j < tech.availability.length; j++) {
      availabilityHTML += '<div class="slot free">' + tech.availability[j] + '</div>';
    }

    // إنشاء بطاقة الفني
    let div = document.createElement("div");
    div.className = "tech-card";
    div.innerHTML =
      '<div class="tech-head">' +
        '<div class="tech-avatar">' + tech.initials + '</div>' +
        '<div>' +
          '<div class="tech-name">' + tech.name + '</div>' +
          '<div class="tech-job">' + tech.job + ' · Rating: ' + tech.rating + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:13px; color: gray; margin-top:6px;">Availability</div>' +
      '<div class="availability">' + availabilityHTML + '</div>' +
      '<div class="tech-actions" style="margin-top:8px;">' +
        '<button onclick="alert(\'' + tech.name + ' - ' + tech.job + '\')" class="btn-details">Details</button>' +
        '<button onclick="openConfirm(' + tech.id + ')" class="btn-confirm">Confirm</button>' +
      '</div>';

    techGrid.appendChild(div);
  }
}

// عند الضغط على عنصر خدمة نغير الخدمة المختارة ونعرض الفنيين
for (let i = 0; i < serviceItems.length; i++) {
  serviceItems[i].addEventListener("click", function () {
    // إزالة التحديد من الكل
    for (let k = 0; k < serviceItems.length; k++) {
      serviceItems[k].classList.remove("active");
    }

    // تفعيل العنصر اللي ضغط عليه المستخدم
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

// إغلاق نافذة الحجز
function closeModal() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  form.reset();
}

cancelBtn.addEventListener("click", closeModal);

// إغلاق النافذة لو ضغط المستخدم خارجها
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// تأكيد الحجز عند إرسال الفورم
form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Booking confirmed! We'll contact you soon.");
  closeModal();
});

// الحصول على اسم الخدمة من عنصر الخدمة المختارة
function getServiceName(id) {
  for (let i = 0; i < serviceItems.length; i++) {
    if (serviceItems[i].getAttribute("data-id") === id) {
      return serviceItems[i].textContent.trim();
    }
  }
  return "";
}

// عرض الفنيين أول ما تفتح الصفحة
renderTechs(selectedService);
