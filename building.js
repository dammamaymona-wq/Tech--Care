//  قائمة الفنيين للبناء 
const technicians = [
  { id: 1, name: "Ali Carpenter", job: "Door Repair Specialist", availability: ["09:00", "12:00", "15:00"], serviceId: 1 },
  { id: 2, name: "Huda Al-Kabir", job: "Kitchen Cabinet Expert", availability: ["10:00", "13:00", "16:00"], serviceId: 2 },
  { id: 3, name: "Samer Wood", job: "Wood Ceiling Installer", availability: ["09:30", "14:00", "17:00"], serviceId: 3 },
  { id: 4, name: "Layla Plaster", job: "Plastering Expert", availability: ["08:00", "11:00", "14:00"], serviceId: 4 },
  { id: 5, name: "Omar Painter", job: "Exterior Painting Specialist", availability: ["09:00", "12:00", "15:00"], serviceId: 5 }
];

// عناصر من الصفحة بجلب عناصر من الصفحة عشان اتعامل معها في الجافا
const techList = document.getElementById("techList");
const serviceItems = document.querySelectorAll(".service-item"); // يمسك كل العناصر يلي إلها class = "service-item"، يعني الخدمات في القائمة الجانبية
const backdrop = document.querySelector(".modal-backdrop"); // يمسك الخلفية السوداء يلي بتظهر فوق الصفحة لما يفتح الحجز
const modal = backdrop.querySelector(".modal");   //    من داخل الـ backdrop بجيب العنصر .modal نفسه
const techInfo = document.getElementById("techInfo");// هذا مكان كتابة اسم الفني والمعلومات باول الحجز
const bookingForm = document.getElementById("bookingForm");// نموذج الحجز كامل
const technicianIdInput = document.getElementById("technician_id");//  هدول الحقول المخفية (hidden) يلي بنحط فيهم أرقام الفني والخدمة (هي ويلي تحت)
const serviceIdInput = document.getElementById("service_id");
const cancelBtn = document.getElementById("cancelBtn");//  زر إغلاق الحجز

let currentServiceId = 1; // يخزن أي خدمة حالياً مُختارة، ويستخدم لعرض الفنيين المرتبطين فيها

// دالة تعرض الفنيين حسب الخدمة
function renderTechnicians(serviceId) {
  techList.innerHTML = ""; // تفريغ العنصر قبل اعادة العرض 

  const filteredTechs = technicians.filter(t => t.serviceId === serviceId); // نأخذ فقط الفنيين الذين يطابقون serviceId

  if (filteredTechs.length === 0) { // اذا فش فنيين بعرض هاي الرساله 
    techList.innerHTML = "<p>No technicians available for this service.</p>";
    return;
  }

  filteredTechs.forEach(tech => {    //  يعطيها class للتصميم   ينشئ DIV جديدة تمثل كرت الفني
    const card = document.createElement("div");
    card.className = "tech-card";
// availability.map() ينشئ span لكل وقت
// join("") حتى يدمجهم بدون فواصل
    card.innerHTML = ` 
      <div class="tech-head">
        <div class="tech-avatar">${tech.name.charAt(0)}</div>   
        <div>
          <h4 class="tech-name">${tech.name}</h4>
          <p class="tech-job">${tech.job}</p>
        </div>
      </div>
      <div class="availability">
        ${tech.availability.map(time => `<span class="slot free">${time}</span>`).join("")} 
      </div>
      <div class="tech-actions">
        <button class="btn-confirm">Confirm</button>
      </div>
    `;

    // زر التأكيد يفتح الحجز   عند الضغط يستدعي دالة فتح الحجز ويمرر:الفني الذي تم النقر عليه رقم الخدمة 
    const confirmBtn = card.querySelector(".btn-confirm");
    confirmBtn.addEventListener("click", () => {
      openModal(tech, serviceId);
    });

    techList.appendChild(card);// يضيف الكرت للواجهة 
  });
}

// فتح الحجز
function openModal(tech, serviceId) {
  technicianIdInput.value = tech.id;
  serviceIdInput.value = serviceId;
  techInfo.textContent = `${tech.name} — ${tech.job} (Service: ${getServiceName(serviceId)})`;// نعرض معلومات الفني أعلى الحجز

  // التعديل المهم: إظهار فورم الحجز والخلفية
  backdrop.setAttribute("aria-hidden", "false");
}

// إغلاق الحجز
function closeModal() {
  backdrop.setAttribute("aria-hidden", "true");
  bookingForm.reset();
}

// دالة تجيب اسم الخدمة حسب الـ ID
function getServiceName(id) {
  const item = document.querySelector(`.service-item[data-id="${id}"]`);
  return item ? item.textContent : "Unknown Service";
}

// تغيير الخدمة عند الضغط
serviceItems.forEach(item => {
  item.addEventListener("click", () => {
    serviceItems.forEach(i => i.classList.remove("active"));//  إزالة تمييز الخدمة السابقة
    item.classList.add("active");// تفعيل الخدمة الجديدة
    currentServiceId = Number(item.dataset.id);// تغيير رقم الخدمة الحالية
    renderTechnicians(currentServiceId);// إعادة عرض الفنيين
  });
});

// زر الإلغاء
cancelBtn.addEventListener("click", closeModal);

// تأكيد الحجز
bookingForm.addEventListener("submit", (e) => { // طبعا ما برسله بشكل حقيقي 
  e.preventDefault();
  alert("Booking confirmed! Thank you."); // بعرض الرسالة لما احجز
  closeModal();// بسكر الحجز 
});

// لما يعرض الصفحة اول اشي 
renderTechnicians(currentServiceId);