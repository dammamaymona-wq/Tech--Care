// بيانات الفنيين حسب الخدمة
const healthTechs = {
  "Home Nursing": [
    { name: "Ahmad Saleh", job: "Home Nurse", initials: "AS", availability: ["9am", "12pm", "5pm"] },
    { name: "Sara Ali", job: "Home Care Specialist", initials: "SA", availability: ["1pm", "4pm", "8pm"] }
  ],
  "Health Checkup": [
    { name: "Dr. Lina", job: "General Physician", initials: "DL", availability: ["10am", "2pm", "6pm"] }
  ],
  "Patient Follow-up": [
    { name: "Mohammad N.", job: "Family Doctor", initials: "MN", availability: ["All Day"] }
  ],
  "Physiotherapy": [
    { name: "Omar Khaled", job: "Physiotherapist", initials: "OK", availability: ["3pm", "6pm", "10pm"] }
  ],
  "Remote Consult": [
    { name: "Dr. Yara", job: "Online Consultant", initials: "DY", availability: ["Online"] }
  ]
};

// دالة عرض الفنيين حسب الخدمة
function renderTechs(service) {
  const grid = document.getElementById("techGrid");
  grid.innerHTML = ""; // ننظف المحتوى القديم

  const techs = healthTechs[service];

  for (let i = 0; i < techs.length; i++) {
    const t = techs[i];

    // نص الأوقات المتاحة
    let times = "";
    for (let j = 0; j < t.availability.length; j++) {
      times += '<div class="slot free">' + t.availability[j] + '</div>';
    }

    // نص بطاقة الفني
    const card = 
      '<div class="tech-card">' +
        '<div class="tech-head">' +
          '<div class="tech-avatar">' + t.initials + '</div>' +
          '<div>' +
            '<div class="tech-name">' + t.name + '</div>' +
            '<div class="tech-job">' + t.job + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="availability">' + times + '</div>' +
        '<div class="tech-actions">' +
          '<button class="btn-confirm" onclick="openModal(\'' + t.name + '\')">Confirm</button>' +
        '</div>' +
      '</div>';

    grid.innerHTML += card;
  }
}

// عناصر الفورم وأزرار الإغلاق
const modal = document.getElementById("modalBackdrop");
const cancelBtn = document.getElementById("cancelBtn");

// فتح نافذة التأكيد
function openModal(name) {
  document.getElementById("modalTechInfo").innerHTML = "<strong>" + name + "</strong>";
  modal.style.display = "flex";
}

// إغلاق النافذة عند الضغط على زر الإلغاء
cancelBtn.onclick = function() {
  modal.style.display = "none";
};

// التعامل مع اختيار الخدمة
const items = document.querySelectorAll(".service-item");

for (let i = 0; i < items.length; i++) {
  items[i].addEventListener("click", function() {
    // إزالة التفعيل من العنصر السابق
    const active = document.querySelector(".service-item.active");
    if (active) {
      active.classList.remove("active");
    }
    // تفعيل العنصر الحالي
    this.classList.add("active");

    // عرض الفنيين للخدمة المختارة
    renderTechs(this.getAttribute("data-service"));
  });
}

// عرض الفنيين لأول خدمة بشكل تلقائي عند تحميل الصفحة
renderTechs("Home Nursing");
