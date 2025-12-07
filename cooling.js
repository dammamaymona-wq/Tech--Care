// بيانات الفنيين - كل فني عنده خدمات متعددة (services) وتقييم (rating)
const technicians = [
  { id: 1, name: "Ahmad Saleh", job: "AC Installation Expert", initials: "AS", services: [1, 3], availability: ["09:00", "11:00", "15:00"], rating: 4.7 },
  { id: 2, name: "Sara Majid", job: "AC Repair Specialist", initials: "SM", services: [2, 4, 7], availability: ["10:00", "13:00", "16:30"], rating: 4.8 },
  { id: 3, name: "Khalid Omar", job: "Maintenance Technician", initials: "KO", services: [3, 5, 6], availability: ["09:30", "12:30", "14:00"], rating: 4.6 },
  { id: 4, name: "Maya Fares", job: "Cooling System Troubleshooter", initials: "MF", services: [7], availability: ["10:00", "13:30", "17:00"], rating: 4.5 },
  { id: 5, name: "Yousef Amin", job: "Refrigerant Specialist", initials: "YA", services: [4], availability: ["09:00", "12:00", "15:00"], rating: 4.4 },
];

// خدمة مختارة حالياً
let selectedService = 1;

// عناصر الصفحة المهمة
const techGrid = document.getElementById("techGrid"); // مكان عرض الفنيين
const serviceItems = document.querySelectorAll(".service-item"); // عناصر الخدمات
const modal = document.getElementById("modalBackdrop"); // نافذة الحجز
const modalTechInfo = document.getElementById("modalTechInfo"); // عرض معلومات الفني في الحجز
const techInput = document.getElementById("technician_id"); // input مخفي لرقم الفني
const serviceInput = document.getElementById("service_id"); // input مخفي لرقم الخدمة
const form = document.getElementById("confirmForm"); // نموذج الحجز
const cancelBtn = document.getElementById("cancelBtn"); // زر إلغاء الحجز

// دالة تعرض الفنيين حسب الخدمة المختارة
function renderTechs(serviceId) {
  techGrid.innerHTML = ""; // نمسح المحتوى القديم
  
  // فلترة الفنيين اللي بيقدموا الخدمة المختارة
  const filtered = technicians.filter(t => t.services.includes(+serviceId));
  
  if (filtered.length === 0) {
    techGrid.innerHTML = '<div class="no-tech">No technicians available.</div>';
    return;
  }
  
  // إنشاء بطاقة لكل فني
  filtered.forEach(t => {
    // ننشئ HTML لساعات التوفر
    const availabilityHTML = t.availability.map(time => `<div class="slot free">${time}</div>`).join("");
    
    // ننشئ div للفني
    const card = document.createElement("div");
    card.className = "tech-card";
    card.innerHTML = `
      <div class="tech-head">
        <div class="tech-avatar">${t.initials}</div>
        <div>
          <div class="tech-name">${t.name}</div>
          <div class="tech-job">${t.job} · Rating: ${t.rating}</div>
        </div>
      </div>
      <div class="availability-label">Availability</div>
      <div class="availability">${availabilityHTML}</div>
      <div class="tech-actions">
        <button onclick="viewDetails(${t.id})" class="btn-details">Details</button>
        <button onclick="openConfirm(${t.id})" class="btn-confirm">Confirm</button>
      </div>
    `;
    
    techGrid.appendChild(card);
  });
}

// دالة لفتح نافذة تأكيد الحجز
function openConfirm(id) {
  const tech = technicians.find(t => t.id === id);
  if (tech) {
    modalTechInfo.textContent = `${tech.name} — ${tech.job} (Service: ${getServiceName(selectedService)})`;
    techInput.value = tech.id;
    serviceInput.value = selectedService;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
  }
}

// دالة إغلاق الحجز 
function closeModal() {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
  form.reset();
}

// زر الإلغاء يغلق الحجز
cancelBtn.addEventListener("click", closeModal);

// إغلاق الجحز لو ضغط المستخدم على الخلفية (خارج الحجز)
modal.addEventListener("click", e => {
  if (e.target === modal) {
    closeModal();
  }
});

// دالة عرض تفاصيل الفني في رسالة منبثقة
function viewDetails(id) {
  const tech = technicians.find(t => t.id === id);
  if (tech) {
    alert(`${tech.name}\n${tech.job}\nAvailable: ${tech.availability.join(", ")}`);
  }
}

// دالة تجلب اسم الخدمة من القائمة
function getServiceName(id) {
  const service = Array.from(serviceItems).find(item => item.getAttribute("data-id") === id.toString());
  return service ? service.textContent.trim() : "";
}

// التحكم باختيار الخدمة من القائمة
serviceItems.forEach(item => {
  item.addEventListener("click", () => {
    serviceItems.forEach(i => i.classList.remove("active")); // إزالة التمييز عن كل الخدمات
    item.classList.add("active"); // تمييز الخدمة المختارة
    selectedService = item.getAttribute("data-id"); // تغيير رقم الخدمة المختارة
    renderTechs(selectedService); // إعادة عرض الفنيين حسب الخدمة الجديدة
  });
});

// عند تأكيد الحجز (نموذج الحجز)
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Booking confirmed! We'll contact you soon.");
  closeModal();
});

// عرض الفنيين أول مرة عند تحميل الصفحة
renderTechs(selectedService);
